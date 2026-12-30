import { useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  IdCard,
  Layers,
  LayoutDashboard,
  Mail,
  Wrench,
} from 'lucide-react';

const ITEMS = [
  { id: 'hero', label: 'About', href: '#hero', icon: IdCard },
  { id: 'skills', label: 'Skills & stack', href: '#skills', icon: Wrench },
  { id: 'work', label: 'Work', href: '#work', icon: Layers },
  { id: 'desk', label: 'On my desk', href: '#desk', icon: LayoutDashboard },
  { id: 'experience', label: 'Experience', href: '#experience', icon: Briefcase },
  { id: 'education', label: 'Education', href: '#education', icon: GraduationCap },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
];

export default function StudioDock({ activeSection, onJump }) {
  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const getScale = (idx) => {
    if (reduced || hoveredIdx < 0) return 1;
    const dist = Math.abs(idx - hoveredIdx);
    if (dist === 0) return 1.14;
    if (dist === 1) return 1.05;
    return 1;
  };

  return (
    <nav className="ps-dock-wrap" aria-label="Workshop tool tray">
      <div className="ps-dock" onMouseLeave={() => setHoveredIdx(-1)}>
        {ITEMS.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className="ps-dock-btn"
              aria-label={item.label}
              aria-current={isActive ? 'location' : undefined}
              style={{ transform: `scale(${getScale(idx)})` }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => onJump?.(item.href)}
            >
              <Icon size={17} strokeWidth={2} aria-hidden="true" />
              <span className="ps-dock-label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
