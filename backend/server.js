const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());


const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(
  'https://fjxoavctytguiilmptol.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

  app.post('/customers', async (req, res) => {
    const { name, email } = req.body;
    const { data, error } = await supabase
      .from('customers')
      .insert([{ name, email }])
      .select(); 
  
    if (error) return res.status(500).json({ error: error.message });
    res.json(data[0]);
  });
  app.post('/products', async (req, res) => {
    const { product_name, price } = req.body;
    const { data, error } = await supabase
      .from('products')
      .insert([{ product_name, price }])
      .select();
  
    if (error) return res.status(500).json({ error: error.message });
    res.json(data[0]);
  });
  app.post('/orders', async (req, res) => {
    const { customer_id } = req.body;
    const { data, error } = await supabase
      .from('orders')
      .insert([{ customer_id }])
      .select();
  
    if (error) return res.status(500).json({ error: error.message });
    res.json(data[0]);
  });
  app.post('/order-items', async (req, res) => {
    const { order_id, product_id, quantity } = req.body;
    const { data, error } = await supabase
      .from('order_items')
      .insert([{ order_id, product_id, quantity }])
      .select();
  
    if (error) return res.status(500).json({ error: error.message });
    res.json(data[0]);
  });
  app.get('/orders', async (req, res) => {
    try {
      
      const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select('order_id, customer_id, order_date, customers(name)')
        .order('order_id');
  
      if (ordersError) throw ordersError;
  
      
      const results = [];
      for (let order of orders) {
        const { data: items, error: itemsError } = await supabase
          .from('order_items')
          .select('quantity, products(price)')
          .eq('order_id', order.order_id);
  
        if (itemsError) throw itemsError;
  
        const total_amount = items.reduce((sum, item) => sum + item.quantity * item.products.price, 0);
  
        results.push({
          order_id: order.order_id,
          customer_name: order.customers.name,
          total_amount
        });
      }
  
      res.json(results);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
        
  
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
