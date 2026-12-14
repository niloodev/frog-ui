/** Any `data-*` attribute, for props objects that reach the DOM, such as `data-tauri-drag-region`. */
export type DataAttributes = {
  [attribute: `data-${string}`]: string | boolean | undefined;
};
