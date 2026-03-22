import { NextResponse } from 'next/server';
import { anthropic } from '@/lib/anthropic';
import { supabase } from '@/lib/supabase';
import { Item } from '@/types';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { vibe, mode } = await req.json();

    // 1. Fetch available items from Supabase
    const { data: items, error } = await supabase
      .from('items')
      .select('*');

    if (error) throw error;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'No items in closet' }, { status: 400 });
    }

    if (mode === 'Random') {
      const selected = selectRandomOutfit(items);
      return NextResponse.json({ outfit: selected });
    }

    // 2. Use Anthropic to pick items based on vibe
    const prompt = `You are a fashion stylist. Based on the user's available closet items and their desired vibe, pick an outfit consisting of one Top, one Bottom, and optionally one Outerwear, one Footwear, and one Accessory.

    User's desired vibe: ${vibe || 'stylish and comfortable'}

    Available items (JSON): ${JSON.stringify(items.map(i => ({ id: i.id, name: i.name, category: i.category })))}

    Respond ONLY with a JSON object containing the IDs of the selected items for each category: {"top": "ID", "bottom": "ID", "outerwear": "ID", "footwear": "ID", "accessory": "ID"}. If a category is not needed, use null.`;

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 500,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = message.content[0].type === 'text' ? message.content[0].text : '';
    const selection = JSON.parse(content.substring(content.indexOf('{'), content.lastIndexOf('}') + 1));

    const selectedItems = items.filter(item =>
      Object.values(selection).includes(item.id)
    );

    return NextResponse.json({ outfit: selectedItems });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to generate outfit' }, { status: 500 });
  }
}

function selectRandomOutfit(items: Item[]) {
  const categories = ['Tops', 'Bottoms', 'Outerwear', 'Footwear', 'Accessories'];
  const selection = [];

  for (const cat of categories) {
    const catItems = items.filter(i => i.category === cat);
    if (catItems.length > 0 && (cat === 'Tops' || cat === 'Bottoms' || Math.random() > 0.5)) {
      selection.push(catItems[Math.floor(Math.random() * catItems.length)]);
    }
  }

  return selection;
}
