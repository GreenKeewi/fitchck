'use client';

import React from 'react';
import Link from 'next/link';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#f9f6f5] dark:bg-neutral-900 shadow-sm">
      <div className="flex items-center gap-4">
        <button className="text-[#3d6600] dark:text-[#a9ee57] hover:opacity-80 transition-opacity active:scale-95">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <Link href="/">
          <h1 className="font-['Epilogue'] font-black text-[#2f2e2e] dark:text-[#f9f6f5] italic text-2xl tracking-tighter">FitCheck</h1>
        </Link>
      </div>
      <Link href="/settings">
        <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:opacity-80 transition-opacity">
          <img
            alt="User Profile"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxIcYRJCzVSq6u7Md_CoDF2INO0hSOifObDJEvD-c22PEHAmmD9F4vVnD4gHr8xqYOVxRohVDf_2ydu1GVXGsQ1EBO3e7YErNou6Y9pKojZu9o-71ONfSXrO7esGiF8ELb7pvnvWFUtCtQtRwHTcqYPftKns8qiL6b29aeb1vvsgjMp60mjb7aHgn7Z_O0gbxltdePjeS-DJH6GEIIStM7fvWAfgQrES18eZepStuLeQVEfYuGdPmnsHGAjTv0ZY8uQXY8ZWdZRA"
            className="w-full h-full object-cover"
          />
        </div>
      </Link>
    </header>
  );
};
