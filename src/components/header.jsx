import { FaSearch } from 'react-icons/fa'

const Header = () => {
    return (
        <header className="bg-white shadow-sm px-10 py-4 flex justify-between items-center sticky top-0 z-50">
            <div className="text-3xl font-bold text-green-600">ShopAce</div>

            <div className="bg-gray-100 px-5 py-2 rounded-lg">
                Grocery Shop
            </div>

            <nav className="flex gap-8 font-medium">
                <a href='/'>Shops</a>
                <a href='/'>Offers</a>
                <a href='/'>Contact</a>
                <a href='/'>Pages</a>
            </nav>

            <div className="flex items-center gap-4">
                <FaSearch className='text-xl'/>
                <button className="bg-green-500 text-white px-5 py-2 rounded-md">Join</button>
                <button className="bg-green-500 text-white px-5 py-2 rounded-md">Become a Seller</button>
            </div>
        </header>
    )
};

export default Header;