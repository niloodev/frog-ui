import { useEffect, useState } from "react";
import type { FormEvent } from "react";

const LONG_ENOUGH = 12;
const CODE_LENGTH = 6;

const START = {
  name: "Ines Prado",
  about: "Draws tiles. Sleeps near the reeds.",
  skills: ["tiles", "napping"],
  home: "north",
  flies: 12 as number | null,
  nap: "2026-12-24",
  awake: ["Rain", "Full moon"],
  born: "1994-03-21",
  color: "#5cc8e8",
};

export function useSettings() {
  const [frog, setFrog] = useState(START);
  const [photo, setPhoto] = useState<string>();
  const [cover, setCover] = useState<string>();
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const weak = password.length > 0 && password.length < LONG_ENOUGH;

  const halfCode = code.length > 0 && code.length < CODE_LENGTH;

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTried(true);
    if (weak || halfCode) {
      event.currentTarget
        .querySelector<HTMLInputElement>(
          weak ? "[name=password]" : "[name=code]",
        )
        ?.focus();
      return;
    }
    setStatus("saving");
    setTimeout(() => setStatus("saved"), 900);
  };

  useEffect(() => {
    if (!photo) return;
    return () => URL.revokeObjectURL(photo);
  }, [photo]);
  useEffect(() => {
    if (!cover) return;
    return () => URL.revokeObjectURL(cover);
  }, [cover]);

  const set =
    <TKey extends keyof typeof START>(key: TKey) =>
    (value: (typeof START)[TKey]) => {
      setFrog((current) => ({ ...current, [key]: value }));
      setStatus((current) => (current === "saved" ? "idle" : current));
    };

  return {
    frog,
    set,
    photo,
    setPhoto: (file: File | null) =>
      setPhoto(file ? URL.createObjectURL(file) : undefined),
    cover,
    setCover: (file: File | null) =>
      setCover(file ? URL.createObjectURL(file) : undefined),
    password,
    setPassword,
    passwordError: tried && weak ? "Use at least 12 characters" : undefined,
    code,
    setCode,
    codeError: tried && halfCode ? "Type all six digits" : undefined,
    status,
    save,
    touch: () =>
      setStatus((current) => (current === "saved" ? "idle" : current)),
    reset: () => {
      setFrog(START);
      setPhoto(undefined);
      setCover(undefined);
      setPassword("");
      setCode("");
      setTried(false);
      setStatus("idle");
    },
  };
}
