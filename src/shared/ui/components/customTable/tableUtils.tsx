import type { ReactNode } from "react";

export const EmptyValue = ({ text = "—" }) => <span className="text-sm text-muted-foreground">{text}</span>;

export const renderWithFallback = <T,>(value: T, renderer: (val: T) => ReactNode): ReactNode => {
  return value !== undefined && value !== null && value !== "" ? renderer(value) : <EmptyValue />;
};
