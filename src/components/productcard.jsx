import { useContext, useState } from "react";
import { CartContext } from "../context/cartcontext";

const ProductCard = ({product}) => {
    const { addToCart } = useContext(CartContext);

    return (
        <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
            <img
               src={product.image}
               className="w-full h-[180px] object-cover rounded-lg"
               onError={(e) => {
                e.target.src ='https://via.placeholder.com/200x180?text=Grocery'
               }}
               className='w-full h-[180px] object-cover rounded-lg' />


            <h2 className="text-lg font-semibold mt-3">{product.name}</h2>
            <p className="text-gray-500">{product.weight}</p>

            <div className="flex gap-3 items-center mt-2">
                <span className="text-green-600 font-bold">${product.price}</span>
                <span className="line-through text-gray-400">${product.oldprice}</span>
            </div>


            <button 
                onClick={() => addToCart(product)}
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded-md w-full">
                    Add To Cart
            </button>
        </div>
    );
};

export default ProductCard;