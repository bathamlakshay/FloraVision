import { Search,ShoppingCart,Menu} from  'lucide-react'
import plant from '../assets/plant.png'


function Navbar() {
    return (
     <nav className='flex items-center justify-between px-12 py-4 bg-transparent absolute top-0 left-0 right-0 z-10'>

     <div className='flex items-center gap-2'>
        <img src={plant} alt="logo" className='w-8 h-8' />
        <span className='text-white font-bold text-lg'>FloraVision</span>
     </div>

     <ul className='flex items-center gap-8 text-white '>
        <li className='cursor-pointer hover:text-white transition'>Home</li>
        <li className='cursor-pointer hover:text-white transition'>Plants type</li>
        <li className='cursor-pointer hover:text-white transition'>More</li>
        <li className='cursor-pointer hover:text-white transition'>Contact</li>
     </ul>

     <div className='flex items-center gap-8'>
        <Search size={22} className='text-white'/>
        <ShoppingCart size={22} className='text-white'/>
        <Menu size={22} className='text-white'/>
     </div>
      
     </nav>
    )
}

export default Navbar