import React from 'react'
// import {Header} from './sections/Header'\
import { Gallery4 } from './ui/gallery4'
const demoData = {
  title: "Skills",
  description:
    "My Tech Stack",
};
const Projects = () => {
  return (
    <>
    <section  id="skills" className='w-[90%] h-auto px-10 bg-white-600 shadow-xxl text-cyan-800 rounded-lg mx-auto py-t-8'>
      <Gallery4 data={demoData} />
    </section>
    
    </>
  )
}

export default Projects
{/* <h1>Hello worl</h1> */}