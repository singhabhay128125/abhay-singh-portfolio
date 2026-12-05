import {
  Award,
  BookOpen,
  BrainCircuit,
  Code2,
  Facebook,
  Github,
  GraduationCap,
  Instagram,
  Layout,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Server,
  Wrench,
} from 'lucide-react';

const ICON_COMPONENTS = {
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Mail,
  MessageCircle,
  Phone,
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Wrench,
  Award,
  BookOpen,
  GraduationCap,
};

export function DynamicIcon({ name, className = 'w-4 h-4', ...props }) {
  const Icon = ICON_COMPONENTS[name] || Code2;
  return <Icon className={className} aria-hidden="true" {...props} />;
}
