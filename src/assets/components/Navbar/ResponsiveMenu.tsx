import { Logo } from "../../../image"
import { NavLink } from "../../constant/Navlink"

type RepsonsiveMenuProps = {
    showMenu : boolean
}

const ResponsiveMenu = ({showMenu} : RepsonsiveMenuProps) => {
  return (
    <div className={`${showMenu ? "left-0" : "left-[-100%]"} 
    fixed top-0 flex flex-col bg-white dark:bg-gray-900 dark:text-white h-screen w-[75%]
    px-8 py-8 z-50`}>
      <div className="mt-10">
        <img src={Logo} alt="image" className="w-20"></img>
        <div>
            <ul className="flex flex-col gap-4">
                {NavLink.map((item) => (
                    <li key={item.id } className="text-lg font-semibold hover:text-yellow-500
                    border-b border-gray-100 dark:border-gray-800 pb-4 duration-500 ">
                        <a href={item.path} > {item.name}</a>
                    </li>
                ))}
            </ul>
        </div>
        </div>
        <div className=" mt-auto">
           <button className="text-semibold bg-primary rounded -xl dark:text-white px-5 py-1">
                join now
            </button> 
      </div>
    </div>
  )
}

export default ResponsiveMenu
