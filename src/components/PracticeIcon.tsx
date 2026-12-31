import {
  Building2,
  Scale,
  Landmark,
  Zap,
  Home,
  ReceiptText,
  ShieldCheck,
  Users,
  FileText,
  Handshake,
  Gavel,
  Radio,
} from 'lucide-react';

export function PracticeIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: 'building' | 'scale' | 'landmark' | 'zap' | 'home' | 'receipt' | 'shield' | 'users' | 'file' | 'handshake' | 'gavel' | 'radio';
  className?: string;
}) {
  switch (name) {
    case 'building':
      return <Building2 className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'home':
      return <Home className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'receipt':
      return <ReceiptText className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'users':
      return <Users className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'file':
      return <FileText className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'gavel':
      return <Gavel className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'radio':
      return <Radio className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
