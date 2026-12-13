/** Lower case and no accents, so `sao` finds `São`. */
export const plainText = (text: string) =>
  text
    .normalize("NFD")
    .replaceAll(/\p{Diacritic}/gu, "")
    .toLowerCase();
