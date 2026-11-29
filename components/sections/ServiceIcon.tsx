import {
  BookOpen,
  Building2,
  FileText,
  Landmark,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import type { ServiceIconName } from "@/content/types";

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

const iconMap = {
  FileText,
  Receipt,
  BookOpen,
  Building2,
  ShieldCheck,
  Landmark,
};

export function ServiceIcon({ name, className = "h-6 w-6" }: ServiceIconProps) {
  const Icon = iconMap[name] ?? FileText;
  return <Icon aria-hidden="true" className={className} />;
}
