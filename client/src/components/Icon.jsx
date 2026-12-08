import {
  AlertTriangle, Baby, Badge, BadgeAlert, Briefcase, Car, EyeOff, FileText, Gavel, Hand, HeartHandshake, Home, Landmark,
  Lock, Megaphone, Receipt, Scale, Search, Shield, ShieldAlert, ShieldCheck, ShoppingBag, Sparkles, TrafficCone, Users,
} from 'lucide-react';

const MAP = {
  scale: Scale, gavel: Gavel, car: Car, shield: Shield, 'shield-alert': ShieldAlert, 'shield-check': ShieldCheck, users: Users,
  home: Home, briefcase: Briefcase, 'shopping-bag': ShoppingBag, landmark: Landmark, search: Search, lock: Lock,
  'file-text': FileText, 'eye-off': EyeOff, megaphone: Megaphone, 'heart-handshake': HeartHandshake, baby: Baby,
  'traffic-cone': TrafficCone, hand: Hand, 'badge-alert': BadgeAlert, 'alert-triangle': AlertTriangle, receipt: Receipt,
  badge: Badge, sparkles: Sparkles,
};

export const ICON_NAMES = Object.keys(MAP);

export default function Icon({ name, ...props }) {
  const C = MAP[name] || Scale;
  return <C aria-hidden="true" {...props} />;
}
