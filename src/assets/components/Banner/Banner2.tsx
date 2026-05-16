import { Collection2 } from "../../../image";

const Banner2 = () => {
  return (
  
    <>
    <span id="about"></span>
      <div className="bg-white dark:bg-gray-800 py-10 md:py-16">
      <div className="container ">
        <div className="mb-8 lg:mb-16 "> 
            {/* align center and +5 year exp*/}
          <span className="section text-black">Why Choose Us</span>
          <h1 className="capitalize mt-3 text-3xl md:text-4xl lg:text-5xl text-white font-bold">
            your trusted <span className="text-primary">Fashion Partner</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items center">
          {/* left */}
          <div className="relative">
            <div className="bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-xl md:rounded-2xl">
              <img
                src={Collection2}
                alt="image"
                className="w-full max-h-[300px] lg:max-h-[500px] object-cover mx-auto rounded:xl lg:rounded-2xl shadow-xl"
              ></img>

              <div className="absolute -bottom-4 -right-2 bg-white dark:bg-gray-800 rounded-xl lg:rounded-2xl p-4 lg:p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary w-12 h-12 lg:h-14 lg:w-14 flex items-center justify-center rounded-xl lg:rounded-2xl font-bold">+5</div>
                  <div>
                    <p className="font-bold dark:text-white">Years</p>
                    <p className="text-sm text-gray-400">Experience</p>
              </div>
            </div>
            </div>
          </div>
          </div>
        

        {/* right */}
        <div>
         <h1 className=" mt-3 mb-3 text-2xl md:text-3xl lg:text-4xl text-white flex item-center justify-center font-bold">
                Quality Fashion for Everyone
          </h1>
          <p className="text-white">Fashion Partner We bring you the latest trends in fashion at unbeatable prices. From casual everyday wear to elegant party outfits, discover a wide range of clothing and accessories for every occasion.</p>
          <br>
          </br>
        <p className="text-gray-600 dark:text-gray-400">Fashion Partner We bring you the latest trends in fashion at unbeatable prices. From casual everyday wear to elegant party outfits, discover a wide range of clothing and accessories for every occasion.</p>
        </div>
        
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <button className="primary-btn">Explore Store</button>
            <button className="secondary-btn">Contact us</button>
        </div>
        
      </div>
    </div>
</div>
    </>
 
  );
};

export default Banner2;
