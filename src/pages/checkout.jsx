import { useContext, useState } from "react";
import { CartContext } from "../context/cartcontext";

const Checkout = () => {
  const { cart } = useContext(CartContext);
  const [showPopup, setShowPopup] = useState(false);

  const subtotal = cart.reduce(
    (acc, item) => acc + item.qty * Number(item.price),0
  );

  const delivery = 2;
  const total = subtotal + delivery;


  const handleOrder = () => {
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };


  return (
     <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-2 gap-8">

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-5">Billing Details</h2>


          <input type='text' placeholder="Full Name" className="w-full border p-3 mb-4 rounded" />
          <input type='text' placeholder="Address" className="w-full border p-3 mb-4 rounded" />
          <input type='text' placeholder="Phone Number" className="w-full border p-3 mb-4 rounded" />
          <input type='text' placeholder="City" className="w-full border p-3 mb-4 rounded" />
        </div>


        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-5">Order Summary</h2>

          {cart.map((item, index) => (
            <div key={index} className="flex justify-between border-b py-3">
              <span>{item.name} x {item.qty}</span>
              <span>${(item.qty * Number(item.price)).toFixed(2)}</span>
            </div>
          ))};

          <div className="mt-5 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery</span>
              <span>${delivery.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button 
          onClick={handleOrder}
          className="w-full mt-6 bg-green-500 text-white py-3 rounded-lg">
            Place Order
          </button>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white px-10 py-8 rounded-2xl shadow-2xl text-center animate-bounce">
            <h2 className="text-3xl text-green-600 font-bold mb-3">✅ Order Placed!</h2>
            <p className="text-gray-600">Your order has been placed successfully.</p>
          </div>
        </div>
      )}
     </div>
  );
};

export default Checkout;