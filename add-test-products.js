// Quick script to add 2 test products to Supabase
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://jlbagibgdcmkrnlcvvpp.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_2FyAosVDZUaY8dzOBr7SKQ_DLybJvJX';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const testProducts = [
  {
    id: `test_${Date.now()}_1`,
    name: 'Premium Cotton T-Shirt',
    category: 'Clothes',
    price: 499,
    stock: 50,
    description: 'Comfortable 100% cotton t-shirt. Perfect for everyday wear.',
    image: 'https://via.placeholder.com/300x300?text=Cotton+T-Shirt'
  },
  {
    id: `test_${Date.now()}_2`,
    name: 'Wireless Earbuds Pro',
    category: 'Electronics',
    price: 4999,
    stock: 25,
    description: 'Premium wireless earbuds with noise cancellation and 30-hour battery life.',
    image: 'https://via.placeholder.com/300x300?text=Wireless+Earbuds'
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
