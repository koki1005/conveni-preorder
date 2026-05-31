import type { ReactNode } from "react";
import { navigate } from "./useRoute";

type Props = {
  to: string;
  className?: string;
  children: ReactNode;
};

export default function Link({ to, className, children }: Props) {
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
