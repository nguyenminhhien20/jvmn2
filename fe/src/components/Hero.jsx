const Hero = () => {
  return (
    <section className="container mx-auto px-4 py-4">
      <div className="grid grid-cols-12 gap-4">
        {/* Main Slider (Mô phỏng) */}
        <div className="col-span-12 lg:col-span-8 relative rounded-xl overflow-hidden group h-[300px] lg:h-[400px]">
          <img 
            src="https://img.tgdd.vn/itg/campaign/apple-m-1-1200x450.png" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            alt="Banner chính"
          />
          <div className="absolute bottom-10 left-10 text-white">
            <button className="bg-primary hover:bg-orange-600 px-8 py-3 rounded-full font-bold shadow-lg transition-all">
              MUA NGAY
            </button>
          </div>
        </div>
        
        {/* Side Banners */}
        <div className="hidden lg:col-span-4 lg:flex flex-col gap-4">
          <div className="h-1/2 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
            <img src="https://img.tgdd.vn/itg/campaign/Right-1-390x210-1.png" className="w-full h-full object-cover" />
          </div>
          <div className="h-1/2 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
            <img src="https://img.tgdd.vn/itg/campaign/Right-2-390x210.png" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;