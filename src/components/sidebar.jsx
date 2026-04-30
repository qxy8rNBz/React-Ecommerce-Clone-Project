const Sidebar = () => {
    const categories = [
        'Fruits & vegetables',
        'Meat & Fish',
        'Snacks',
        'Pet Care',
        'Home & Cleaning',
        'Dairy',
        'Cooking',
        'Breakfast',
        'Beverage',
        'Health & Beauty'
    ];
 
 return (
    <div className="w-[230px] bg-white h-screen p-6 shadow-sm fixed left-0 top-[76px]">
        {categories.map((cat,index) => (
            <div key={index} className="py-4 border-b cursor-pointer hover:text-green-600">
                {cat}
            </div>
        )
        )}
    </div>
 );
};


export default Sidebar;