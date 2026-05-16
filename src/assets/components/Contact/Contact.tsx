import { ContactInfo } from "../../constant/Contact"


const Contact = () => {
  return (
    <>
    <span id="contact"></span>
    <div className="py-10 lg:py-14 bg-white dark:bg-black">
      <div className='container'>
        <div className="mb-7 lg:mb-10 text-center">
            <span className="section">Get In Touch</span>
            <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl mt-4">Contact Us</h1>

        </div>
    
        <div className='grid grid-cols-1 lg:grid-cols-5 gap-3 lg:gap-4'>
            <div className='lg:col-span-2'>
                <p>
                Have questions about our products? We're here to help!</p>
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-4">
                    {ContactInfo.map((item)=>(
                        <div key={item.id} className=" group flex items-center gap-4 p-3 lg:p-4 bg-gray-50 dark:bg-gray-900
                        border border-gray-100 dark:border-gray-800
                        hover:border-primary rounded-2xl">
                            <div className="bg-primary text-white h-10 w-10 lg:w-14 lg:h-14 flex items-center justify-center rouneded-xl hover:scale-110 duration-500">
                              <item.icon/>
                            </div>
                            <div className="dark:text-white">
                                <h1 className="font-bold text-xs lg:text-base">{item.title}</h1>
                                <h1 className="text-gray-600 dark:text-gray-400 text-xs lg:text-base">{item.value}</h1>
                            </div>
                            </div>
                    ))}      
                </div>
                </div>
             
            
            <div className='lg:col-span-3'>
              <div className="bg-gray-50 dark:bg-gray-900 p-5 lg:p-8 rounded-xl lg:rounded-2xl shadow-xl">
                <h3 className="text-xl lg:text-2xl font-bold dark:text-white text-center lg:text-start mb-4 lg:mb-6">Send us a Message</h3>
                <form action="" className="sapce-y-3 lg:space-y-5">
                  <div className="grid gird-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                    <input type="text" placeholder="Your Name" className="w-full px-4 py-3 lg:py-4 rounded-xl lg:rounded-2xl border-2 dark:border-gray-800 dark:text-white focus:outline-none focus:border-primary duration-500"></input>
                    <input type="email" placeholder="Your email" className="w-full px-4 py-3 lg:py-4 rounded-xl lg:rounded-2xl border-2 dark:border-gray-800 dark:text-white focus:outline-none focus:border-primary duration-500"></input>
                  </div>
                  
                    <input type="text" placeholder="Your subject" className="w-full px-4 py-3 lg:py-4 rounded-xl lg:rounded-2xl border-2 dark:border-gray-800 dark:text-white focus:outline-none focus:border-primary duration-500"></input>

                    <textarea name="" id="" placeholder="Your message" className="w-full px-4 py-3 lg:py-4 rounded-xl lg:rounded-2xl border-2 dark:border-gray-800 dark:text-white focus:outline-none focus:border-primary duration-500" resize-none></textarea>
                  
                    <button className="primary-btn">
                      send message
                    </button>
                  
                </form>
              </div>
            </div>
        </div>
      </div>
    </div>
    </>
    
  )
}

export default Contact
