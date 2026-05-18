'use client';

import React from 'react';
import Link from 'next/link';

export interface GradientNavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  gradientFrom: string;
  gradientTo: string;
  target?: string;
  highlight?: boolean;
}

interface GradientMenuProps {
  items: GradientNavItem[];
  className?: string;
}

export default function GradientMenu({ items, className = '' }: GradientMenuProps) {
  return (
    <ul
      style={{ display: 'flex', gap: '8px', alignItems: 'center', listStyle: 'none', margin: 0, padding: 0 }}
      className={className}
    >
      {items.map((item, idx) => (
        <li
          key={idx}
          className={`grad-pill${item.highlight ? ' grad-pill-highlight' : ''}`}
          style={{
            '--grad-from': item.gradientFrom,
            '--grad-to': item.gradientTo,
            '--glow-color': `${item.gradientFrom}55`,
          } as React.CSSProperties}
        >
          {/* Gradient fill overlay */}
          <span className="grad-pill-bg" />

          {/* Invisible full-size link */}
          <Link
            href={item.href}
            target={item.target}
            rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
            style={{ position: 'absolute', inset: 0, zIndex: 20 }}
            aria-label={item.title}
          />

          {/* Icon */}
          <span className="grad-pill-icon">{item.icon}</span>

          {/* Label */}
          <span className="grad-pill-label">{item.title}</span>
        </li>
      ))}
    </ul>
  );
}
