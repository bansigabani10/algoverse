import React from 'react'
import { motion } from 'framer-motion'

function Hero() {
  return (
    <section className='text-center py-24 px-6'>

      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className='text-6xl font-extrabold'
      >
        Learn DSA With
        <span className='text-cyan-400'> Animations</span>
      </motion.h1>

      <p className='mt-6 text-xl text-slate-300 max-w-3xl mx-auto'>
        Visualize Stack, Queue, Trees, Sorting Algorithms,
        and master DSA concepts interactively.
      </p>

      <button className='mt-8 bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-2xl text-xl font-semibold'>
        Start Learning
      </button>
    </section>
  )
}

export default Hero