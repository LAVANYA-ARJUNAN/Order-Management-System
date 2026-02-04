import React, { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000";

function App() {
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [orderCustomerId, setOrderCustomerId] = useState("");
  const [orderId, setOrderId] = useState("");
  const [orderProductId, setOrderProductId] = useState("");
  const [orderQuantity, setOrderQuantity] = useState("");
  const [orders, setOrders] = useState([]);

  const getOrders = async () => {
    const res = await fetch(`${API_URL}/orders`);
    const data = await res.json();
    setOrders(data);
  };

  const addCustomer = async () => {
    await fetch(`${API_URL}/customers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: customerName, email: customerEmail }),
    });
    setCustomerName("");
    setCustomerEmail("");
  };

  const addProduct = async () => {
    await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product_name: productName, price: Number(productPrice) }),
    });
    setProductName("");
    setProductPrice("");
  };

  const createOrder = async () => {
    await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer_id: Number(orderCustomerId) }),
    });
    setOrderCustomerId("");
  };

  const addOrderItem = async () => {
    await fetch(`${API_URL}/order-items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order_id: Number(orderId),
        product_id: Number(orderProductId),
        quantity: Number(orderQuantity),
      }),
    });
    setOrderId("");
    setOrderProductId("");
    setOrderQuantity("");
  };

  useEffect(() => {
    getOrders();
  }, []);

  return (
    <div className="container">
      <h1>Order Management System</h1>

      <div className="card">
        <h2>Add Customer</h2>
        <input placeholder="Customer Name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
        <input placeholder="Customer Email" value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} />
        <button onClick={addCustomer}>Add Customer</button>
      </div>

      <div className="card">
        <h2>Add Product</h2>
        <input placeholder="Product Name" value={productName} onChange={e => setProductName(e.target.value)} />
        <input placeholder="Price" value={productPrice} onChange={e => setProductPrice(e.target.value)} />
        <button onClick={addProduct}>Add Product</button>
      </div>

      <div className="card">
        <h2>Create Order</h2>
        <input placeholder="Customer ID" value={orderCustomerId} onChange={e => setOrderCustomerId(e.target.value)} />
        <button onClick={createOrder}>Create Order</button>
      </div>

      <div className="card">
        <h2>Add Order Item</h2>
        <input placeholder="Order ID" value={orderId} onChange={e => setOrderId(e.target.value)} />
        <input placeholder="Product ID" value={orderProductId} onChange={e => setOrderProductId(e.target.value)} />
        <input placeholder="Quantity" value={orderQuantity} onChange={e => setOrderQuantity(e.target.value)} />
        <button onClick={addOrderItem}>Add Item</button>
      </div>

      <div className="card">
        <h2>Orders</h2>
        <button onClick={getOrders}>Refresh</button>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.order_id}>
                <td>{o.order_id}</td>
                <td>{o.customer_name}</td>
                <td>₹{o.total_amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default App;
