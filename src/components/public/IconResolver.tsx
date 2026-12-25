import {
  Award,
  BookOpen,
  Building2,
  GraduationCap,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Sprout,
  Trees,
  Users,
} from "lucide-react";

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "BookOpen":
      return <BookOpen className={className} />;
    case "Trees":
      return <Trees className={className} />;
    case "GraduationCap":
      return <GraduationCap className={className} />;
    case "Sprout":
      return <Sprout className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "Heart":
      return <Heart className={className} />;
    case "Award":
      return <Award className={className} />;
    case "Building2":
      return <Building2 className={className} />;
    case "Users":
      return <Users className={className} />;
    case "HeartHandshake":
    default:
      return <HeartHandshake className={className} />;
  }
}
