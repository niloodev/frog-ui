let locks = 0;
let before = { overflow: "", paddingRight: "" };

/** Keeps the page still behind a modal, without a jump where the scroll bar was. */
export function lockScroll() {
  const { style, clientWidth } = document.documentElement;
  locks += 1;
  if (locks === 1) {
    before = { overflow: style.overflow, paddingRight: style.paddingRight };
    const bar = window.innerWidth - clientWidth;
    style.overflow = "hidden";
    if (bar > 0) style.paddingRight = `${bar}px`;
  }
  return () => {
    locks -= 1;
    if (locks === 0) Object.assign(style, before);
  };
}

/** The animations of the modal itself. What moves inside it is not worth waiting for. */
export const wayOut = (dialog: HTMLDialogElement) =>
  dialog
    .getAnimations({ subtree: true })
    .filter(({ effect, timeline }) => {
      const target = (effect as KeyframeEffect | null)?.target;
      return (
        timeline === document.timeline &&
        (target === dialog || target?.classList.contains("frog-modal__panel"))
      );
    })
    .map((animation) => animation.finished);

/** What was asked for, or the choice already made when the browser stops at another one of its group. */
export function firstFocus(dialog: HTMLElement) {
  const asked = dialog.querySelector<HTMLElement>("[data-autofocus]");
  const current = document.activeElement;
  if (asked || !(current instanceof HTMLInputElement)) return asked;
  if (current.type !== "radio" || current.checked) return null;
  return dialog.querySelector<HTMLElement>(
    `input[type="radio"][name="${CSS.escape(current.name)}"]:checked`,
  );
}
