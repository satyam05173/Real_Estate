import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden ' id='Footer'>

<div className='container mx-auto flex flex-col md:flex-row justify-between items-start'>
<div className='w-full md:w-1/3 mb-8 md:mb-0'>

    <img src={assets.logo_dark} alt="" />

    <p className='text-gray-400 mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente voluptate nulla pariatur blanditiis veritatis? Quod facere fuga necessitatibus, ratione. </p>
</div>
<div className='w-full md:w-1/5 mb-8 md:mb-0'>

<h3 className='text-white text-lg font-semibold mb-4'>Company</h3>
<ul className='flex flex-col gap-2 text-gray-400'>
    <li className='mb-2'><a href="#Header" className='text-gray-400 hover:text-white'>Home</a></li>
    <li className='mb-2'><a href="#About" className='text-gray-400 hover:text-white'>About Us</a></li>
    
    <li className='mb-2'><a href="#Contact" className='text-gray-400 hover:text-white'>Contact Us</a></li>

</ul>
</div>
<div className='w-full md:w-1/3'>
<h3 className='text-white text-lg font-semibold mb-4'>Subscribe to our newsletter</h3>
<p className='text-gray-400 mb-4 max-w-80'>The latest news, articles, and resources, sent to your inbox weekly.</p>

<div className='flex gap-2'><input type="email" placeholder="Enter your email" className="p-2 border border-gray-700 rounded-l-md focus:outline-none" />
<button className="bg-blue-600 text-white px-4 rounded-r-md hover:bg-blue-700">Subscribe</button></div>             

</div>
</div>

<div className='border-t border-gray-700 mt-10 py-4 text-center text-gray-500'>

    <p className='text-gray-500 text-center py-6 mt-0'> CopyRight 2025  © Real Estate. All rights reserved.</p>

</div>
    </div>
  )
}

export default Footer