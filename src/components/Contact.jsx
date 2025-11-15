import React from 'react'
import { motion } from "motion/react"


const Contact = () => {
  return (
    <motion.div
     initial={{ opacity: 0, x: -200  }}
     whileInView={{ opacity: 1, x: 0 }}
     transition={{ duration: 1 }}
     viewport={{ once:true }}
    className=' text-center p-6 py-20 lg:px-32 w-full overflow-hidden ' id='Contact'>


<h1 className=' text-2xl sm:text-4xl font-bold mb-2 text-center'>Contact <span className='underline underline-offset-4 decoration-1 under font-light'>With Us</span></h1>
<p className='text-gray-500 max-w-80 text-center mb-12 mx-auto' >Ready to Make a Move? Let's Build Your Future Together</p>


<form  className='max-w-2xl mx-auto text-gray-600  pt-8'>
    <div className=' flex flex-wrap'>
    <div  className='w-full md:w-1/2 text-left md:pl-4'> Your Name
    <input type="text" placeholder='Your Name' className='border border-gray-300   py-3 rounded w-full px-4 mt-2' name='Name' required />
    </div>
    
    <div  className='w-full md:w-1/2 text-left md:pl-4'> Your Email
    <input type="email" placeholder='Your Email' name='Email' className='border border-gray-300   py-3 rounded w-full px-4 mt-2' required />
    </div>
    </div>

    
    <div  className='w-full text-left md:pl-4 mt-6'> Your Message
    <textarea placeholder='Your Message' name='Message' className='border border-gray-300   py-3 rounded w-full px-4 mt-2 h-32' required ></textarea>   
    </div>

    <button className='bg-blue-500 text-white py-3 px-6 rounded mt-4'>Send Message</button>
</form>
    </motion.div>
  )
}

export default Contact