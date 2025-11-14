import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.book.price, 0).toFixed(2);

  const checkoutHandler = async () => {
    if (!user) {
      navigate('/login?redirect=/cart');
      return;
    }

    try {
      const orderItems = cartItems.map(item => ({
        bookId: item.book._id,
        quantity: item.qty
      }));

      const { data } = await axios.post('/api/checkout', { orderItems, totalPrice });
      clearCart();
      navigate(`/order-history`);
    } catch (error) {
      console.error('Checkout failed', error);
      // You can add a toast notification here to show the error
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/" className="text-blue-500">Go shopping</Link></p>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {cartItems.map((item) => (
              <div key={item.book._id} className="flex items-center justify-between border-b py-4">
                <div className="flex items-center">
                  <img src={item.book.imageUrl} alt={item.book.title} className="w-16 h-20 object-cover mr-4" />
                  <div>
                    <Link to={`/book/${item.book._id}`} className="text-lg font-semibold">{item.book.title}</Link>
                    <p className="text-gray-600">${item.book.price}</p>
                    <p>Qty: {item.qty}</p>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.book._id)} className="text-red-500">
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div>
            <div className="border p-4 rounded">
              <h2 className="text-2xl font-bold mb-4">Subtotal</h2>
              <p className="text-xl font-semibold mb-4">${totalPrice}</p>
              <button
                onClick={checkoutHandler}
                className="w-full bg-blue-500 text-white px-4 py-2 rounded"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
