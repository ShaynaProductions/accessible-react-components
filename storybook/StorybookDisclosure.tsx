import type { ReactNode } from "react";

interface StorybookDisclosureProps {
  children: ReactNode;
  title: string;
}

export function StorybookDisclosure({
  children,
  title,
}: StorybookDisclosureProps) {
  return (
    <details className="storybookDisclosure" open>
      <summary className="storybookDisclosure__trigger">{title}</summary>
      <div className="storybookDisclosure__panel">{children}</div>
    </details>
  );
}