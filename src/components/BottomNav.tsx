'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const BottomNav: React.FC = () => {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { label: 'Closet', icon: 'checkroom', href: '/' },
    { label: 'Generate', icon: 'casino', href: '/generate' },
    { label: 'Saved', icon: 'bookmark', href: '/saved' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-[#f9f6f5]/70 dark:bg-neutral-900/70 backdrop-blur-xl rounded-t-[24px] shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`flex flex-col items-center justify-center rounded-xl px-5 py-1.5 active:scale-90 transition-all duration-200 ${
            isActive(item.href)
              ? 'bg-[#a9ee57] text-[#254100]'
              : 'text-[#2f2e2e] dark:text-[#f9f6f5] opacity-50 hover:bg-[#f3f0ef] dark:hover:bg-neutral-800'
          }`}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive(item.href) ? "'FILL' 1" : "'FILL' 0" }}>
            {item.icon}
          </span>
          <span className="font-['Be_Vietnam_Pro'] text-[10px] uppercase tracking-widest font-bold mt-1">
            {item.label}
          </span>
        </Link>
      ))}
    </nav>
  );
};
