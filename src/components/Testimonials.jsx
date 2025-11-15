import React from 'react'
import { assets ,testimonialsData} from '../assets/assets'
import { motion } from "motion/react"
const Testimonials = () => {
  return (
    <motion.div
     initial={{ opacity: 0, x: 100 }}
     whileInView={{ opacity: 1, x: 0 }}
     transition={{ duration: 1 }}
     viewport={{ once:true }}
    className='container mx-auto py-10 lg:px-32 w-full overflow-hidden ' id='Testimonials'>
<h1 className=' text-2xl sm:text-4xl font-bold mb-2 text-center'>Customer <span className='underline underline-offset-4 decoration-1 under font-light'>Testimonials</span></h1>
<p className='text-gray-500 max-w-80 text-center mb-12 mx-auto' >Real Stories from Those Who Found Home With Us</p>

<div className='flex flex-wrap justify-center  gap-8 '>
    {testimonialsData.map((testimonial,index)=>(
        <div key={index} className='max-w-[300px] border shadow-lg rounded px-8 py-12  items-center'>
            <img src={testimonial.image} alt={testimonial.name} className='w-20 h-20 rounded-full mb-4 mx-auto '/>      
            <div>
                <h2 className='text-xl font-bold text-center text-gray-800'>{testimonial.name}</h2>
                <p className='text-gray-500 text-sm mb-4 text-center'>{testimonial.title} </p>   
               <div className='flex
                justify-center gap-1 text-red-500 mb-4'>
                {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <img key={starIndex} src={assets.star_icon} alt="Star" />
                ))}     
               </div>
              <p className='text-gray-500'> {testimonial.text}</p>
            </div>
        </div>
    ))}              
</div>
    </motion.div>
  )
}

export default Testimonials