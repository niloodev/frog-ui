import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import ts from "typescript";
import type { Plugin } from "vite";

const ID = "virtual:component-props";
const ROOT = join(import.meta.dirname, "../src");

export interface PropRow {
  name: string;
  type: string;
  required: boolean;
  initial?: string;
  note?: string;
}

function walk(folder: string): string[] {
  return readdirSync(folder).flatMap((item) => {
    const path = join(folder, item);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const parse = (path: string) =>
  ts.createSourceFile(
    path,
    readFileSync(path, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    path.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );

function readProps(): Record<string, PropRow[]> {
  const files = walk(ROOT);
  const types = new Map<
    string,
    ts.InterfaceDeclaration | ts.TypeAliasDeclaration
  >();
  const initials = new Map<string, Map<string, string>>();

  for (const path of files.filter(
    (file) => file.endsWith(".types.ts") || file.endsWith("/tone.ts"),
  )) {
    parse(path).forEachChild((node) => {
      if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
        types.set(node.name.text, node);
      }
    });
  }
  for (const path of files.filter((file) => /\/(\w+)\/\1\.tsx$/.test(file))) {
    parse(path).forEachChild((node) => {
      const props = ts.isFunctionDeclaration(node)
        ? node.parameters[0]?.name
        : undefined;
      if (!props || !ts.isObjectBindingPattern(props)) return;
      const name = (node as ts.FunctionDeclaration).name!.text;
      initials.set(
        name,
        new Map(
          props.elements
            .filter((element) => element.initializer)
            .map((element) => [
              (element.propertyName ?? element.name).getText(),
              element.initializer!.getText(),
            ]),
        ),
      );
    });
  }

  const spellOut = (type: string) => {
    const alias = types.get(type);
    const text =
      alias && ts.isTypeAliasDeclaration(alias) ? alias.type.getText() : type;
    return text.replace(/\s+/g, " ").replace(/^\| /, "");
  };

  const collect = (name: string, rows: Map<string, PropRow>) => {
    const node = types.get(name);
    if (!node) return;
    if (ts.isTypeAliasDeclaration(node)) {
      if (!ts.isUnionTypeNode(node.type)) return;
      const branches = node.type.types.map((part) => {
        const branch = new Map<string, PropRow>();
        collect(part.getText(), branch);
        return branch;
      });
      for (const branch of branches) {
        for (const [prop, row] of branch) {
          const required = branches.every((other) => other.get(prop)?.required);
          rows.set(prop, { ...row, required });
        }
      }
      return;
    }
    for (const member of node.members) {
      if (!ts.isPropertySignature(member) || !member.type) continue;
      const prop = member.name.getText();
      const type = spellOut(member.type.getText());
      if (prop === "ref" || type === "undefined" || rows.has(prop)) continue;
      const note = ts
        .getJSDocCommentsAndTags(member)
        .map((doc) => ts.getTextOfJSDocComment(doc.comment))
        .filter(Boolean)
        .join(" ");
      rows.set(prop, {
        name: prop,
        type,
        required: !member.questionToken,
        ...(note && { note }),
      });
    }
    node.heritageClauses?.forEach((clause) =>
      clause.types.forEach((parent) => {
        collect(parent.expression.getText(), rows);
        parent.typeArguments?.forEach((argument) =>
          collect(argument.getText(), rows),
        );
      }),
    );
  };

  return Object.fromEntries(
    [...types.keys()]
      .filter((name) => name.endsWith("Props"))
      .map((name) => {
        const component = name.slice(0, -"Props".length);
        const rows = new Map<string, PropRow>();
        collect(name, rows);
        const list = [...rows.values()].map((row) => {
          const initial = initials.get(component)?.get(row.name);
          return initial ? { ...row, initial } : row;
        });
        list.sort((a, b) => Number(b.required) - Number(a.required));
        return [component, list];
      }),
  );
}

/** Reads the props of every component from its types, so the catalog never falls behind. */
export function componentProps(): Plugin {
  return {
    name: "component-props",
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    load: (id) =>
      id === `\0${ID}`
        ? `export default ${JSON.stringify(readProps())}`
        : undefined,
  };
}
