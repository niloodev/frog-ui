"use client";

import { createContext } from "react";

/** Inside a drawer there is room for the names, and no point in folding. */
export const UnfoldedContext = createContext(false);
