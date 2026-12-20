"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import answers from "./solutions.json";

// Each example contains the manipulable's values. The lesson still validates
// the construction and supplies its own explanation through its normal check.
const examples: Readonly<Record<string, object>> = answers;

type Preview = {
  key: string;
  value: object;
  wasDone: boolean;
};
type Solution = {
  preview: Preview | null;
  show: (preview: Preview | null) => void;
};
const SolutionContext = createContext<Solution | null>(null);
export const useSolution = () => useContext(SolutionContext);

export function SolutionProvider({ children }: { children: ReactNode }) {
  const [preview, show] = useState<Preview | null>(null);
  return (
    <SolutionContext.Provider value={{ preview, show }}>
      {children}
    </SolutionContext.Provider>
  );
}

export function solutionFor(
  lesson: string,
  page: number,
  wasDone: boolean,
): Preview | null {
  // Density has separate stores for the mould and the materials lab.
  const key = lesson === "fq2-06" && page === 5 ? "fq2-06:lab" : lesson;
  if (!Object.hasOwn(examples, key)) return null;
  return { key, value: { ...examples[key], checked: true }, wasDone };
}
