import { Collection } from "../../../image";

const Banner = () => {
  return (
    <div className="bg-white dark:bg-gray-900 py-10 md:py-14">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 items center">
        {/* left */}
        <div className="order-2 lg:order-1 dark:text-white space-y-4">
        <span className="section">Limited Time Offer</span>
        <h1 className=" mt-3 text-3xl md:text-4xl lg:text-5xl font-bold">Summer Sale <span className="block text-primary">Up to 50% Off</span></h1>
        <p className="text-gray-600 dark:text-gray-400">Grab your favorite styles before they're gone. Premium quality fashion at unbeatable prices.</p>

        <div className="flex flex-col sm:flex-row gap-3  ">
            <button className="primary-btn">Shop Now</button>
            <button className="secondary-btn">View Collection</button>
        </div>
      </div>

    {/* Right */}
      <div className="relative order-1 lg:order-2">
        <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-xl md:rounded-2xl">
            <img src={Collection} alt="image"
            className="w-full max-h-[280px] md:max-h-[400px] object-contain  mx-auto hover:scale-105 duration-500"></img>

            <div className=" bg-primary h-12 w-12 lg:h-20 lg:w-20 rounded-full flex justify-center items-center text-sm lg:text-base absolute top-2 right-5 font-bold">
                50% <br/> OFF
            </div>
        </div>
        
      </div>
      </div>
    </div>
</div>
  );
};

export default Banner;
