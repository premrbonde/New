import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data } = await axios.get('/api/orders/myorders');
      setOrders(data);
    };
    if (user) {
      fetchOrders();
    }
  }, [user]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">My Orders</h1>
      {orders.length === 0 ? (
        <p>You have no orders.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="border p-4 rounded">
              <div className="flex justify-between items-center mb-2">
                <p className="font-semibold">Order ID: {order._id}</p>
                <p>{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                {order.items.map((item) => (
                  <div key={item.book._id} className="flex items-center justify-between py-2">
                    <p>{item.book.title}</p>
                    <p>{item.quantity} x ${item.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <p className="text-right font-bold mt-2">Total: ${order.total.toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
