import React from 'react'
import { LinearGradient } from 'react-text-gradients'


const Work = () => {
  return (
        <section
        id="work"
        className="w-full bg-neutral-800 py-20 px-6 "
        >
    <div className='max-w-5xl mx-auto items-center'>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <LinearGradient gradient={['to left', '#17acff ,#ff68f0']}>
              Feature Case Study
          </LinearGradient>
      </h2>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <LinearGradient gradient={['to left', '#17acff ,#ff68f0']}>
              Curated Work
          </LinearGradient>
      </h2>
    </div>
    </section>
  )
}

export default Work
