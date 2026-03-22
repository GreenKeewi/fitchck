'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Outfit, Item } from '@/types';

export default function SavedOutfitsPage() {
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOutfits();
  }, []);

  async function fetchOutfits() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('outfits')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOutfits(data || []);
    } catch (error) {
      console.error('Error fetching outfits:', error);
      setOutfits(MOCK_OUTFITS);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="px-6 max-w-2xl mx-auto min-h-screen pb-32">
      <div className="space-y-8">
        {outfits.length > 0 ? outfits.map((outfit) => (
          <article key={outfit.id} className="group">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm transition-transform duration-300 hover:scale-[1.02]">
              {/* Outfit Grid Layout based on number of items */}
              <div className={`grid ${outfit.items.length >= 4 ? 'grid-cols-2' : 'grid-cols-3'} gap-0.5 bg-gray-100`}>
                {outfit.items.slice(0, outfit.items.length >= 4 ? 4 : 3).map((item, idx) => (
                  <div key={idx} className={`aspect-square bg-gray-50 overflow-hidden ${outfit.items.length < 4 ? 'col-span-1' : ''}`}>
                    <img className="w-full h-full object-cover" src={item.image_url} alt={item.name} />
                  </div>
                ))}
              </div>

              {/* Card Content */}
              <div className="p-5 flex justify-between items-end">
                <div className="space-y-1">
                  <p className="font-['Be_Vietnam_Pro'] text-[10px] uppercase tracking-widest font-bold text-[#787676]">
                    {outfit.date}
                  </p>
                  <h3 className="font-headline text-xl font-bold">{outfit.name}</h3>
                </div>
                <span className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full ${
                  outfit.source === 'AI' ? 'bg-[#ffbcf7] text-[#810086]' : 'bg-[#a9ee57] text-[#254100]'
                }`}>
                  {outfit.source} {outfit.source === 'AI' ? 'Styled' : ''}
                </span>
              </div>
            </div>
          </article>
        )) : !loading && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="font-body text-[#5c5b5b]">No saved outfits yet. Generate some!</p>
          </div>
        )}
      </div>
    </main>
  );
}

const MOCK_OUTFITS: Outfit[] = [
  {
    id: '1',
    created_at: new Date().toISOString(),
    name: 'Minimalist Layers',
    date: 'Oct 24, 2023',
    source: 'AI',
    items: [
      { id: '1', name: 'Classic Trench', category: 'Outerwear', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANsK9U-fDaBJDFLrV_VBdrSlUnLI_fd4yFrO8gVUqXERpvW7zsn5O2QnLHcov8qVRJoOOf6bMIBflKlt1Dv_uqW54qnoUVZiZRr8DMAP_dVBwPpQqoniNRk-si3ahKNOcZvooyOpm6tC2c49jpfZDhYwpxlW8Y3B2pda3REmFUp7KwJfvm_a2uHHPyaak7_NiGAzZDjAmNbqsIPbUMTznnKE_HTBsshQlJfGwfZQj_3aj7lWpeJodkg8bpUaP_7_-BIagtZTBIBg', created_at: '' },
      { id: '2', name: 'Indigo Denim', category: 'Bottoms', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4dhGftjZAnDsuyP0Q9iGwi07xlLBjVG0OTQ-fOvZBgTx5lebGn_qnAczEEbre4BzGwP3ApUc2z-nmKT59YSF-ptxWpy7fskqkHp1PO_1zL9eEbFcCXOEGLV-tZjSRhNpIlc7_Daw962ckQdt7Wx7s-r6DspFHYnitizfFmfszYiA9FUqa4a71xJXEa_M6lCfpITunWym4isJLZg3uiyGRCP8pYNPBpNJQxY2oXoZ6h0QqWGh-YPKdb7-i-2HrKrlS6L-w4IoYGw', created_at: '' },
      { id: '3', name: 'White Sneakers', category: 'Footwear', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmCkCLhwNCTZR5sBuUnbySkkAb_o48uHUCS2w9Ep1UXCT2bOE8nqLWv7raaw8Cg-b7BiZAulLJQ_4XBakaf1rN6Z2JBX7SXraMrxd0VV4v-J3AgS8_wuSLE9lY_GSqK7rkpIh7G95RCveqhlK03Bo94NiWIvk2Z7aiSlD3jB3AaEi1nUp1zcAITsNMfR3i_L4IX238-aexme_yZIG-Jqteb6l_Hnap9R4kp-RWEm26VSj9RjRJV2EjQGoIcHGK-Jgt5gQX6w2g9g', created_at: '' },
      { id: '4', name: 'Wool Beanie', category: 'Accessories', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBx_nUmdIUs4MmkSagcBIXgvXqyrb_a9JL-BM53KIIA5TAknmJDwpFet3aaAH1ijrEMkyOYlgcK2PY8qF4pWdLDGWutgxsLTwBy4Km0kxS290DBiTvVXkMTcgzh2gDg7Q2eL8NTBtWv5NXNeJtUDEgoSyYaHKEMi48UtKXZyfmYrc3bpn-WNA-xixgyo-hVfNl1QXlFR1ezUea3qCarCV_ATHuIjhGgeGjEeP4xHLpi-QC4QyeK8e0SsW3KPWb2UgIP6RunzqVDrw', created_at: '' },
    ]
  },
  {
    id: '2',
    created_at: new Date().toISOString(),
    name: 'Urban Stealth',
    date: 'Oct 22, 2023',
    source: 'Random',
    items: [
      { id: '5', name: 'Black Hoodie', category: 'Tops', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDl_XrDjcKwAYa6_LNujBkb7ImCgItu67wVrK-_x5FuZ5L_fyz_wWTErdv9fUVKB-_4Kr4yQ881Rm3xDsMUHYVw7y19ZGVMU6dD56096vk_-AQxvro_yRJHHj3xtYtUjDFmb_yQMrBCEj0Czge1xniE3qmbrHhCvgcZBGNIGz8ddcQ62k52ynDSJ8DQ247z5aa8xg52XYvmbJ6887v3zez4AWKxSOnzarxqr0T0cPP-PjE3O5Y-6xzn7h3GiwoLiV9PpylN5AApDA', created_at: '' },
      { id: '6', name: 'Cargo Trousers', category: 'Bottoms', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt-YA_KB3TF2IfY62bH5QrwYynEXEZ-JcCrmtb1O0L8ceEtzlYfQgZuTfgyLMQR7nhtc2pcwUg4pdwYAYr-Snwur-faBtPw54IQrEZTybvsKEgE5YsF1n0KVew_zVv4oWKm-oAlimdOazmkXe0Xl67im20ygoi7BE32QCRDwfGm3t3oWXZCHOQOruCVqWJRhmrmvGRbOgNZTeft-IxN4yvKgm7gKu5PYAv1sIDbDl-uCXb0835Q9e__emDuokI0soeYv16bqj12Q', created_at: '' },
      { id: '7', name: 'Silver Chain', category: 'Accessories', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTsx-DK0x-B9zEIFapYayL0ea6wRXVKc8MJeQ9kE5tzWh0MlMtNBlP5-kX8yQxZQ7oJjtTObr6yH_H5WKqi29UEsggw0RrS36mL2oEtG2BiqkIrRteO5M-Ta_FGOvsie3asl5N1l1Dp5EmX17PS7EhkP6Qtkr1IqV9D3qztr11Yq_mz5IWBcg8KpTooyDE77oc4wNfKhD3D1Z8cMbjIT9ZD3FUhVhw0WYaEtLBCynnQLKAQelqlXdfBN471qhZxe3g6mEd0pSP_w', created_at: '' },
    ]
  }
];
