import React from 'react'
import { beefbrisketnoodles } from '../assets'

function About() {
  return (
    <div className='flex items-center justify-evenly w-full h-[100vh]' id='about'>
        <img 
        src={beefbrisketnoodles} 
        alt="beefbrisket"
        className='w-1/4 '
        />
      <div className='w-1/2'>
        <h3 className='text-3xl font-medium text-orange-500'>About Us</h3>
        <h1 className='text-5xl font-semibold py-4'>We speak the good food language</h1>
        <p className='flex-wrap text-lg'>At our restaurant, we believe that great food brings people together. With a passion for flavor and quality, we serve dishes made from the freshest ingredients, crafted to perfection. Whether you're here for a casual meal or a special celebration, we promise a warm ambiance, exceptional service, and a dining experience to remember.</p>

        <button className="bg-orange-500 text-white py-4 my-6 w-1/6 border font-medium">Learn More</button>
      </div>
    </div>
  )
}

export default About
