import Header from '../components/header';
import Sidebar from '../components/sidebar';
import { useEffect, useState } from 'react';
import Banner from '../components/banner';
import ProductCard from '../components/productcard';
import API from '../services/api';
import CartPopup from '../components/cartpopup';
import Footer from '../components/footer'


const Home = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        API.get('/products')
        .then((res) => {
            console.log(res.data);
            const data = Array.isArray(res.data) ? res.data : [];
            setProducts(data);
        })
        .catch((err) => console.log(err));
    }, []);

    return(
        <>
          <Header />
          <Sidebar />
          <Banner />

          <div className='ml-[250px] p-6 grid grid-cols-4 gap-6'>
            {products.length > 0 ? (
               products.map((item, index) => (
                <ProductCard key={item.id || index} product={item} />
               ))
            ) : (
                <h2>Loading Products...</h2>
            )}
          </div>

          <CartPopup />
          <Footer />
        </>
    );
};


export default Home;