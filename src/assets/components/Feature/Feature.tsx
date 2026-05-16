import { AboutFeatures } from "../../constant/Feature";

const Features = () => {
  return (
    <div className="py-10 md:py-14 bg-white dark:bg-gray-900">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-col-4 gap-3 md:gap-6">
          {AboutFeatures.map((item) => (
            <div
              key={item.id}
              className=" bg-white group dark:bg-gray-700 p-4 md:p-6 rounded-xl md:rounded-2xl hover:shadow-xl duration-500 border border-gray-100 
            dark:border-gray-800 hover:border-primary "
            >
              <div className="h-12 w-12 md:h-16 md:w-16  bg-primary/10 flex justify-center items-center rounded-xl group-hover:bg-primary duration-500">
                <item.icon className="text-primary text-lg md:text-2xl group-hover:text-white" />
              </div>
              <h3 className="font-semibold dark:text-white text-xs md:text-base group-hover:text-primary duration-500">
                {item.text}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
