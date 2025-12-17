import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  className?: string;
};

export default function Icon({ icon: I, className }: Props) {
  return <I className={className} aria-hidden="true" />;
}
    