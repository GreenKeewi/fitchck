'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Item, Category } from '@/types';

const CATEGORIES: Category[] = ['Outerwear', 'Tops', 'Bottoms', 'Footwear', 'Accessories'];

export default function ClosetPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('items')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error('Error fetching items:', error);
      // Fallback to mock data if Supabase isn't set up yet
      setItems(MOCK_ITEMS);
    } finally {
      setLoading(false);
    }
  }

  const filteredItems = activeCategory === 'All'
    ? items
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="px-6 max-w-7xl mx-auto">
      {/* Filter Row */}
      <nav className="flex overflow-x-auto gap-3 py-4 no-scrollbar scroll-smooth sticky top-16 bg-[#f9f6f5] z-40">
        <button
          onClick={() => setActiveCategory('All')}
          className={`whitespace-nowrap px-6 py-2.5 rounded-full font-bold tracking-tight text-sm transition-all ${
            activeCategory === 'All'
              ? 'bg-[#a9ee57] text-[#254100]'
              : 'bg-white/50 text-[#2f2e2e] font-medium hover:bg-white'
          }`}
        >
          All Pieces
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full font-medium text-sm transition-all ${
              activeCategory === cat
                ? 'bg-[#a9ee57] text-[#254100] font-bold'
                : 'bg-white/50 text-[#2f2e2e] hover:bg-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Gallery View: Masonry */}
      {filteredItems.length > 0 ? (
        <div className="masonry-grid mt-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="masonry-item group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden bg-white shadow-sm transition-transform duration-300 group-hover:scale-[1.02]">
                <img
                  alt={item.name}
                  className="w-full object-cover"
                  src={item.image_url}
                />
                <div className="absolute top-3 left-3">
                  <span className={`backdrop-blur-md text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                </div>
                <div className="p-4 bg-white/80 backdrop-blur-sm absolute bottom-0 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform opacity-0 group-hover:opacity-100">
                  <p className="font-headline font-bold text-sm">{item.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : !loading && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 mb-6 rounded-full bg-white flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl opacity-20">checkroom</span>
          </div>
          <h3 className="font-headline font-black text-2xl tracking-tight mb-2 uppercase">bestie your closet is empty 💀</h3>
          <p className="font-body text-[#5c5b5b] mb-8">add some fits to get started with your style journey</p>
          <button className="bg-[#a9ee57] text-[#254100] px-8 py-3 rounded-full font-bold shadow-lg shadow-primary-container/20">Add Item</button>
        </div>
      )}

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 z-50 w-16 h-16 rounded-full bg-[#a9ee57] text-[#254100] shadow-[0_20px_40px_rgba(47,46,46,0.15)] flex items-center justify-center hover:scale-110 active:scale-90 transition-all duration-200">
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </button>
    </div>
  );
}

function getCategoryColor(category: Category) {
  switch (category) {
    case 'Outerwear': return 'bg-[#a9ee57]/90 text-[#254100]';
    case 'Tops': return 'bg-[#ffbcf7]/90 text-[#810086]';
    case 'Bottoms': return 'bg-[#a9ee57]/90 text-[#254100]';
    case 'Footwear': return 'bg-[#fef660]/90 text-[#605c00]';
    case 'Accessories': return 'bg-[#afacac]/90 text-[#2f2e2e]';
    default: return 'bg-white/90 text-black';
  }
}

const MOCK_ITEMS: Item[] = [
  {
    id: '1',
    created_at: new Date().toISOString(),
    name: 'Classic Trench',
    category: 'Outerwear',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGqWRSanUGOgbS6HRVzUDhHCYL6eWoniuCn_lAyug2vqg3vsex1ePTfF1JAosvUVQcXxeuPT70AjYwpnKEUbxpkQhq-h_ffFvzTkhsX0DiExkQ1mC46VupLJT8wr-f58cqn5B_GDhxm2ie4p8DhCPMg9O2Mgvt7fCcfCskI--RY_CKhrv57RltTQ-MAPkLMM0sl-mmqopkpEq0VRoXxd4bhdo6pU7sv5OiyQsEbvieYPbXydMDiEa8prorsKnlDVcUgdOXQa_JQw',
  },
  {
    id: '2',
    created_at: new Date().toISOString(),
    name: 'Essentials Tee',
    category: 'Tops',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOfB3G1D3CIsgeaFMNBJ4p5Er2RlBJA99KRfMWS_M1r2SzlCPSnFXpoByRf6Pzaz8N5xP1R4eDKfznCxOnynS5lg6-PU9_YramvwaotiDGw2OSEF28pXMNaLFtlsAoRKgv_3Rl286p9j4og_KkzCHt8IUIfIs80tZhPS0SL1ZKVJ-g5dkf-KvgMKx0ENpSRzuPrfXvKSlzDUwR74I5B71wDZswE_LO59i-FCIXiNJvcGtcV7rBo60kd92bPTqLMblwp3Qn2u48JA',
  },
  {
    id: '3',
    created_at: new Date().toISOString(),
    name: 'Vintage Denim',
    category: 'Bottoms',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe5RSh3yefgyaB4GwlkFQF9HS6murlTvsqrXLVI8Bz9k4YnK-f8nlwcWZF29RS_t38rwLO9aH93oN_j3csJcWwOkL63Hw9KE0pI6OO693XM8AB1j5k2kn7SCT05JR-PE574LBd314zZWqdZkDpkuR3rgrSCwU9ts0p82zcBxLxttxcqmEBm-UY7mYHLuvuYCnbMKd9ip3Zn2Mxxid2hET7q5WCWbLKEq61ZeYqef0aKI3_uS0yFgVecu5mgCB44rzGjHArdT_R2w',
  },
  {
    id: '4',
    created_at: new Date().toISOString(),
    name: 'Combat Boots',
    category: 'Footwear',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnSHA23CxvmGHtc7GBNXn5v1TUm2JxZVMmAVlF3t6llNtyn06UbnfE9BF9I9osJuPBM69eiZDqoBVpPlQHmDyXMjXLv1lEulLE-67Fs-pkG8_Ezivm2CSQxli4L9v8nKo1AMlGWvkZ3j31dRUxOXIJkaav5x5F5Z0jaMc29ua-gzWgFFG6rDAYpBv2K93zxcKbQmbkdb4CGkiKpCgWXCkl1II0MsF1uX3Xv_GOGstnvqoBFJXgJPGdUaMVw8pB0Z9BWCQAsXy3_g',
  },
  {
    id: '5',
    created_at: new Date().toISOString(),
    name: 'Studio Hoodie',
    category: 'Tops',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTgpV5qYZmwRB_z5Ea1dA1d3rHx4o84qEcG8NYnpD1Bhmmb0Tkh_oNAMOSD0-5nnJDZOiHkB_oF-KYvnHpXLs4yXNlUpVDp9LsjjIqpCUydUC7yrk2JldhyIy6zn5Q3UrgTxYlAWhjqiJAxMf7Tats8YK0ZY0oMi7q4qe3Sh-UKY56O0dOyTokEnQohlq0XMLsI-9WG3_SQe93hwOUZGUjfVlp5fPc94Z0chbR4a9F6Rjk_M6q_ZfeyKMqj23knnLQLl6xFg1kng',
  },
  {
    id: '6',
    created_at: new Date().toISOString(),
    name: 'Chain Link',
    category: 'Accessories',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSpCxY2TgYUtKUZ25X8rgKebMcdUuNYusqtW1q5LG2ox0mmr5fRUpwml_uUc6a7WbXEZa1Yl3t0rm-KYRjccWCRp7LHCGxaRWlbVkMPwllq-tGLRIQLKzn3IaxjC53GgSdK_o3gQ8Jf8QPomTLVdyWaTiS_wyY_j5vBG4ljySQC9glnrCp5GKS4KnRNvJgAcCu5Fa6fi2Bx6Dy4feesfY0YZys2rKdR4VadjlQoAadkobfdIpAxrWOtT4gnrf0BZxeu1XuHWdKiw',
  },
];
