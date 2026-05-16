
import { Logo } from '../../../image'
import { Categories, SocialLinks } from '../../constant/Footer'
import { NavLink } from '../../constant/Navlink'
import { ContactInfo } from '../../constant/Contact'

const Footer = () => {
  return (
    <div className='bg-gray-900 text-white py-10 lg:py-14'>
     <div className='container'>
       <div className="grid grid-cols-2 lg:grid-cols-4">
        <div className='space-y-4'>
          <img src={Logo} alt='image' className='w-20'></img>
          <p className='text-gray-400 text-sm lg:text-base'>Your one-stop destination for trendy fashion. Quality meets style.</p>

        <div className="flex gap-2 justify-center lg:gap-3 lg:justify-start"> 
          {SocialLinks.map((item)=>
          (
            <a key={item.id} href='#' className='h-9 w-9 bg-gray-800 flex justify-center items-center rounded-xl 
            hover:bg-yellow-300 duration-500'>
              <item.icon/>
            </a>
          ))}
        </div>
      </div>

        <div className='text-center lg:text-left'>
          <h3 className='text-base lg:text-lg font-semibold mb-3 lg:mb-4'>Quick Links</h3>
          <ul className='space-y-1.5 lg:space-y-2'>
            {NavLink.map((items)=>(
              <li key={items.id}>
                <a href={items.path}
                className='text-gray-400 hover:text-yellow-500 duration-500 text-sm lg:text-base'>
                  {items.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

{/* categories */}
        <div className='text-center lg:text-left'>
          <h3 className='text-base lg:text-lg font-semibold mb-3 lg:mb-4'>Categories</h3>
          <ul className='space-y-1.5 lg:space-y-2'>
            {Categories.map((items)=>(
              <li key={items.id} className='text-gray-400 hover:text-yellow-500 duration-500 text-sm lg:text-base'>
                  {items.name}
              </li>
            ))}
          </ul>
        </div>

  {/* ContactInfo */}
        <div className='text-center lg:text-left'>
          <h3 className='text-base lg:text-lg font-semibold mb-3 lg:mb-4'>ContactInfo</h3>
          <ul className='space-y-1.5 lg:space-y-2'>
            {ContactInfo.map((item)=>(
              <li key={item.id} className='text-gray-400 hover:text-yellow-500 duration-500 text-sm lg:text-base'>
                {item.value}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className='border-t border-gray-800 mt-8 lg:mt-10 text-center p-4 lg:p-6 text-sm lg:text-center'>
        <p>
          &copy; {new Date().getFullYear()} Fashion Store.All rights reserved
        </p>
      </div>
     </div>
    </div>
  )
}

export default Footer
