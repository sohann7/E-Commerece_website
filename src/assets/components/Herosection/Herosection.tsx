import { BannerImg } from "../../../image"

const Herosection = () => {
  return (
    <div className="relative h-[500px] md:h-[600px]">
      <img src={BannerImg} alt="image" className="w-full h-full object-cover absolute"></img>
        <div className="absolute bg-white/10 dark:bg-black/50 inset-0 ">
            <div className="container h-full flex items-center">
                <div className="space-y-4">
                    <span className="section">
                        New Arrivals 2026
                    </span>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4">Discover Your Perfect Style</h1>
                    <p className="text-sm md:text-md  text-gray-300">explore our latest collection of trendy fashion. Quality meets affordability.</p>
                
                <div className="flex gap-3">
                    <button className="primary-btn ">Shop Now</button>
                    <button className="secondary-btn ">View Collection</button>
                </div>
                </div>

            </div>
        </div>
    </div>
  )
}

export default Herosection
