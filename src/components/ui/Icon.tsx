import {
  AirVent,
  Baby,
  BookOpen,
  Calculator,
  Cctv,
  Clock,
  MapPin,
  MonitorSmartphone,
  Phone,
  Puzzle,
  ShieldCheck,
  Sparkles,
  Sprout,
  Trees,
  Users,
  Utensils,
} from "lucide-react";
import type { IconName } from "@/types/school";

const icons = {
  shield: ShieldCheck,
  users: Users,
  puzzle: Puzzle,
  sprout: Sprout,
  air: AirVent,
  cctv: Cctv,
  smart: MonitorSmartphone,
  activities: Trees,
  hygiene: Sparkles,
  phone: Phone,
  map: MapPin,
  clock: Clock,
  utensils: Utensils,
  book: BookOpen,
  calculator: Calculator,
  baby: Baby,
} as const satisfies Record<IconName, React.ComponentType<{ className?: string }>>;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Glyph = icons[name];
  return <Glyph className={className} aria-hidden />;
}
