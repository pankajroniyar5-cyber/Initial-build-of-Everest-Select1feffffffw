// Quick script to add 2 test products to Supabase
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';

const SUPABASE_URL = 'https://jlbagibgdcmkrnlcvvpp.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_2FyAosVDZUaY8dzOBr7SKQ_DLybJvJX';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const testProducts = [
  {
    id: randomUUID(),
    name: 'Premium Cotton T-Shirt',
    category: 'Clothes',
    price: 499
  },
  {
    id: randomUUID(),
    name: 'Wireless Earbuds Pro',
    category: 'Electronics',
    price: 4999
  }
];

async function addProducts() {
  console.log('🌱 Starting to add 2 test products...');
  
  try {
    const { data, error } = await supabase
      .from('products')
      .insert(testProducts)
      .select();

    if (error) {
      console.error('❌ Error adding products:', error);
      process.exit(1);
    }

    console.log('✅ Successfully added 2 test products!');
    console.log('Products:', data);
    process.exit(0);
  } catch (err) {
    console.error('❌ Exception:', err);
    process.exit(1);
  }
}

addProducts();
