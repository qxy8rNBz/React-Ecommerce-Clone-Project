const Banner = () => {
    return (
        <div className="ml-[250px] p-6">
            <div className="grid grid-cols-3 gap-5">
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e"
                  className="rounded-xl h-[220px] w-full object-cover" />
                
                <img 
                  src="https://images.unsplash.com/photo-1610832958506-aa56368176cf"
                   className="rounded-xl h-[220px] w-full object-cover" />

                <img 
                  src="https://images.unsplash.com/photo-1518843875459-f738682238a6"
                  className="rounded-xl h-[220px] w-full object-cover" />
            </div>
        </div>
    );
};


export default Banner;