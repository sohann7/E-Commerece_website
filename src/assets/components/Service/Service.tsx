import { Services } from "../../constant/Services";

const Service = () => {
  return (
    <div className="py-10 md:py-14 bg-white dark:bg-gray-900">
      <div className="container">
        <div className="dark:text-white mb-10 lg:mb-16">
             <span className="section">Our Categories</span>
          <h1 className=" mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Shop By <span className="text-primary">Category</span></h1>
         </div>

      <div className="grid gird-cols-2 lg:grid-cols-4 gap-5 item-center lg:gap-8">
        {Services.map((item)=>(
          <div key={item.id} className="group bg-white dark:bg-black dark:text-white rounded-xl lg:rounded-2xl p-4 lg:p-8 sapce-y-4 border border-gray-100 dark:border-gray-800 hover:border-primary">
            <div className="bg-primary/10 group-hover:bg-primary h-12 w-12 lg:h-16 lg:w-16 flex items-center justify-center rounded-xl lg:rounded-2xl">
              <item.icon className="text-primary text-xl lg:text-2xl group-hover:text-white"/>
            </div>
            <h3 className="font-bold text-sm lg:text-xl dark:text-white">{item.title}</h3>
            <div>
              <span className="text-xl lg:text-3xl font-bold text-primary">{item.price}</span>
              <span className="text-gray-500 text-xs lg:text-sm">{item.duration}</span>
            </div>
            
            <ul className="hidden lg:block space-y-2">
              {item.description.map((item,index)=>
              (
                <li key={index} className="flex items-center gap-3 text-gray-600 dark:text-gray-400"> 
                <span className="h-5 w-5 bg-primary/10 rounded-full flex items-center justify-center ">
                  <span className="bg-primary h-1.5 w-1.5 rounded-full">
                  </span>
                </span>
                {item}</li>
              ))}
            </ul>
            <button className="primary-btn w-full mt-4">
              Shop Now
            </button>
           </div>
        ))}
        </div>
    </div>
    </div>
  );
};

export default Service
