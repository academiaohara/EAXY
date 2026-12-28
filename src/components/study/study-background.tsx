import type { ReactNode } from "react";
import styles from "./study-background.module.css";

export function StudyBackground({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <svg
        className={styles.lines}
        viewBox="0 0 1440 540"
        preserveAspectRatio="none"
        aria-hidden
      >
        {Array.from({ length: 11 }, (_, i) => (
          <path
            key={i}
            d={`M 400 ${-180 + i * 18} C 840 ${-200 + i * 48}, 1010 ${400 - i * 32}, 1510 ${26 + i * 24}`}
          />
        ))}
      </svg>
      {children}
    </div>
  );
}
