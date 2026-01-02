import React from 'react'
import { Link } from 'react-router-dom'


const Header = () => {
  return (
    <div className='flex items-center justify-between p-2  ' >
        {/* log */}
        <div  className='text-2xl font-bold items-center '>
            <Link to="./">NexCent</Link>

        </div>

        <div className=' gap-6 flex items-center '>
            <Link>Home</Link>
            <Link>Service</Link>
            <Link>Feature</Link>
            <Link>Product</Link>
            <Link>Testimonial</Link>
            <Link>FAQ</Link>
             <Link className='text-green-500 text-2xl'>Login</Link>
             <div className='bg-green-500 p-2 rounded-lg'><Link>Sign up</Link></div>
             

        </div>
        
    </div>
  )
}

export default Header