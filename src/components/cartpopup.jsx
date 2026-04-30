import { useContext, useState} from 'react';
import { CartContext } from '../context/cartcontext';
import { useNavigate } from 'react-router-dom';

const CartPopup = () => {
    const { cart, increaseQty, decreaseQty } = useContext(CartContext);
    const navigate = useNavigate();

    const total = cart.reduce((acc,item) => acc + item.qty * Number(item.price), 0);


    return (
        <div className='fixed right-5 top-[160px] bg-green-500 text-white rounded-xl p-4 w-[270px] h-[300px] shadow-2xl z-50 flex flex-col'>
            <h2 className='font-bold text-lg mb-3'>{cart.length} Items</h2>

            <div className="flex-1 overflow-y-auto pr-1">
                {cart.map((item, index) => (
                    <div key={index} className="bg-white text-black rounded-lg p-2 mb-3">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p>${item.price}</p>

                    <div className="flex justify-between items-center mt-2">
                        <button onClick={() => decreaseQty(item.id)} className="bg-red-500 text-white px-2 rounded">-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => increaseQty(item.id)} className="bg-green-500 text-white px-2 rounded">+</button>
                    </div>
                    </div>
                ))}
            </div>

             <button 
                onClick={() => navigate('/checkout')}
                className='w-full bg-white text-green-600 font-bold py-2 rounded-lg mt-3'>
                    Checkout ${total.toFixed(2)}
                </button>
        </div>
    );
};


export default CartPopup;