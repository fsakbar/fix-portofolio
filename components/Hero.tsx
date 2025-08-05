import React from 'react'
import { TextGenerateEffect } from './ui/text-generate-effect'
import { BackgroundBeamsWithCollision } from './ui/background-beams-with-collision'
import { LinearGradient } from 'react-text-gradients'

const Hero = () => {
  return (
    <div>
        <BackgroundBeamsWithCollision>
        
        <div className="flex justify-center relative my-20 z-10">
            <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
            <p className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
              <LinearGradient gradient={['to left', '#17acff ,#ff68f0']}>
                  Dynamic Web Magic with Next.js
              </LinearGradient>
            </p>

          <TextGenerateEffect
            words="I help founders turn ideas into seamless digital experiences"
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
          />

          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
            Hi! I&apos;m Akbar, a Next.js Developer based in Indonesia.
          </p>

        </div>
      </div>
      </BackgroundBeamsWithCollision>
      
    </div>

  )
}

export default Hero
