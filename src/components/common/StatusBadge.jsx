import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  XCircle, 
  Award, 
  ShieldCheck, 
  Eye, 
  Lock, 
  FileText, 
  Layers,
  Sparkles,
  Star,
  Trophy,
  Medal
} from 'lucide-react';

export const StatusBadge = ({ status, type = 'competition', size = 'normal' }) => {
  if (!status) return null;

  let badgeClass = 'badge-neutral';
  let Icon = FileText;

  const normalized = status.toLowerCase();

  if (normalized.includes('juara 1') || normalized.includes('gold')) {
    badgeClass = 'badge-warning'; // Gold color
    Icon = Trophy;
  } else if (normalized.includes('juara 2') || normalized.includes('silver')) {
    badgeClass = 'badge-info'; // Silver color
    Icon = Medal;
  } else if (normalized.includes('juara 3') || normalized.includes('bronze')) {
    badgeClass = 'badge-purple'; // Bronze color
    Icon = Award;
  } else if (normalized.includes('harapan')) {
    badgeClass = 'badge-success'; // Emerald color
    Icon = Star;
  } else if (normalized.includes('16 besar') || normalized.includes('top 16') || normalized.includes('finalis')) {
    badgeClass = 'badge-purple';
    Icon = Sparkles;
  } else if (normalized.includes('penyisihan')) {
    badgeClass = 'badge-info';
    Icon = Layers;
  } else if (normalized.includes('pemenang')) {
    badgeClass = 'badge-warning';
    Icon = Trophy;
  } else if (normalized.includes('review')) {
    badgeClass = 'badge-info';
    Icon = Eye;
  } else if (normalized.includes('screening')) {
    badgeClass = 'badge-warning';
    Icon = ShieldCheck;
  } else if (normalized.includes('submitted')) {
    badgeClass = 'badge-info';
    Icon = CheckCircle2;
  } else if (normalized.includes('draft')) {
    badgeClass = 'badge-neutral';
    Icon = Clock;
  } else if (normalized.includes('tidak lolos') || normalized.includes('rejected') || normalized.includes('blocked')) {
    badgeClass = 'badge-danger';
    Icon = XCircle;
  } else if (normalized.includes('replicated') || normalized.includes('completed') || normalized.includes('closed') || normalized.includes('public approved') || normalized.includes('clean') || normalized.includes('verified')) {
    badgeClass = 'badge-success';
    Icon = CheckCircle2;
  } else if (normalized.includes('rollout') || normalized.includes('pilot')) {
    badgeClass = 'badge-info';
    Icon = Layers;
  } else if (normalized.includes('planned') || normalized.includes('pending')) {
    badgeClass = 'badge-warning';
    Icon = Clock;
  } else if (normalized.includes('internal only') || normalized.includes('restricted')) {
    badgeClass = 'badge-neutral';
    Icon = Lock;
  }

  const paddingStyle = size === 'sm' ? '0.15rem 0.45rem' : '0.25rem 0.65rem';
  const fontStyle = size === 'sm' ? '0.7rem' : '0.75rem';

  return (
    <span className={`badge ${badgeClass}`} style={{ padding: paddingStyle, fontSize: fontStyle }}>
      <Icon size={size === 'sm' ? 12 : 14} />
      <span>{status}</span>
    </span>
  );
};
