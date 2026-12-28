import type { ReactNode } from "react";

interface StorybookDisclosureProps {
  children: ReactNode;
  title: string;
  open?: boolean;
}

export function StorybookDisclosure({
  children,
  title,
  open = true,
}: StorybookDisclosureProps) {
  return (
    <details className="storybookDisclosure" open={open}>
      <summary className="storybookDisclosure__trigger">{title}</summary>
      <div className="storybookDisclosure__panel">{children}</div>
    </details>
  );
}