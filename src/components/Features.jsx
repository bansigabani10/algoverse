import React from 'react'

function Features() {
  return (
    <section className='grid md:grid-cols-3 gap-8 px-10 py-10'>

      <div className='bg-slate-800 p-8 rounded-3xl'>
        <h2 className='text-2xl font-bold text-cyan-400'>
          Interactive Visuals
        </h2>

        <p className='mt-4 text-slate-300'>
          Understand algorithms with smooth animations.
        </p>
      </div>

      <div className='bg-slate-800 p-8 rounded-3xl'>
        <h2 className='text-2xl font-bold text-purple-400'>
          Quiz Practice
        </h2>

        <p className='mt-4 text-slate-300'>
          Improve your DSA knowledge using MCQs.
        </p>
      </div>

      <div className='bg-slate-800 p-8 rounded-3xl'>
        <h2 className='text-2xl font-bold text-green-400'>
          Responsive UI
        </h2>

        <p className='mt-4 text-slate-300'>
          Works perfectly on mobile and desktop.
        </p>
      </div>

    </section>
  )
}

export default Features