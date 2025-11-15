import React, { useEffect, useState } from 'react'
import { assets ,projectsData} from '../assets/assets'
import { motion } from "motion/react"


const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardToShow, setCardToShow] = useState(1)

  useEffect(() => {
    const updateCardToShow = () => {
      const width = window.innerWidth;  
      if (width >= 1024) {
        setCardToShow(4); // Show 4 cards on large screens
      } else if (width >= 640) {
        setCardToShow(2); // Show 2 cards on medium screens
      } else {
        setCardToShow(1); // Show 1 card on small screens
      }
    };

    updateCardToShow();

    window.addEventListener('resize', updateCardToShow);

    return () => {
      window.removeEventListener('resize', updateCardToShow);
    };
  }, []);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < projectsData.length - cardToShow) {
      setCurrentIndex(currentIndex + 1);
    }
  };
  return (
    <motion.div
     initial={{ opacity: 0, x: -200 }}
     whileInView={{ opacity: 1, x: 0 }}
     transition={{ duration: 1 }}
     viewport={{ once:true }}
    className=' container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden ' id='Projects'>

        <h1 className=' text-2xl sm:text-4xl font-bold mb-2 text-center'>Projects <span className='underline underline-offset-4 decoration-1 under font-light'>Completed</span></h1>
        <p  className='text-gray-500 max-w-80 text-center mb-8 mx-auto'>Crafting Spaces, Building Lagacies-Explore Our Portfolio</p>

         {/* slider button */}

         <div className='flex justify-end items-center mb-8 '>
<button onClick={handlePrev} className='p-3 bg-gray-200 rounded mr-2 ' aria-label='Previous Projects'>

    <img src={assets.left_arrow} alt="Previous" />
</button>

<button onClick={handleNext} className='p-3 bg-gray-200 rounded mr-2 ' aria-label='Next Projects'>

    <img src={assets.right_arrow} alt="Next" />
</button>
         </div>

          {/* Projects Slider Container */}

          <div className='overflow-hidden'>
            <div className='flex gap-8 transition-transform duration-500 ease-in-out'
            
            style={{ transform: `translateX(-${(currentIndex *100 ) / cardToShow}%)` }}>

                {projectsData.map((project,index)=>(

                    <div key={index} className='relative   shrink-0 w-full sm:w-1/4 '>
                    <img src={project.image} alt={project.title}  className='w-full h-auto mb-14'/>
                      <div className=' absolute left-0 right-0 bottom-5 flex justify-center'>

                        <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                           <h2 className='text-xl font-semibold text-gray-800'>{project.title}</h2>
                       
                      <p className=' text-gray-500 text-sm'>{project.price} <span>|</span> {project.location}</p>
                    </div>
                   </div>
                      </div>
  
                ))}
            </div>
          </div>
    </motion.div>
  )
}

export default Projects