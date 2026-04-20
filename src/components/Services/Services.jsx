import React from 'react'
import { FaCameraRetro } from 'react-icons/fa';
import { GiNotebook } from 'react-icons/gi';
import { SlNote } from 'react-icons/sl';

const skillsData = [
    {
        name: "Best Prices",
        icon: (
            <FaCameraRetro className='text-5xl text-primary group-hover:text-black duration-300'/>
        ),
        link: "#",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        aosDelay: "0",
    },
    {
        name: "Fast and Safe",
        icon: (
            <GiNotebook className='text-5xl text-primary group-hover:text-black duration-300'/>
        ),
        link: "#",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        aosDelay: "500",
    },
    {
        name: "Experience Drivers",
        icon: (
            <SlNote className='text-5xl text-primary group-hover:text-black duration-300'/>
        ),
        link: "#",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        aosDelay: "1000",
    },
    
];

const Services = () => {
  return (
    <div className='pb-14 dark:text-white dark:bg-black sm:min-h-[600px] sm:grid sm:place-items-center'>
      <div className='container'>
        <div className='py-12'>
          <h1
              data-aos="fade-up"
           className='font-serif font-semibold text-3xl text-center sm:text-4xl'>Why Choose Us</h1>  
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
            {skillsData.map((skill) => (
                <div key={skill.name}
                data-aos="fade-up"
                data-aos-delay={skill.aosDelay}
                className='card text-center group space-y-3 sm:space-y-6 p-4 sm:py-16 bg-dark hover:bg-primary duration-300 text-white hover:text-black rounded-lg'>
                <div className='grid place-items-center'>{skill.icon}</div>
                <h1 className='text-2xl font-bold'>{skill.name}</h1>
                <p>{skill.description}</p>
                <a href={skill.link}
                className='text-lg font-semibold text-primary py-3 group-hover:text-black duration-300'>
                    Learn More
                </a>
                    
                </div>

            ))}
        </div>
      </div>
      
    </div>
  )
}

export default Services
