"use client"
import React from 'react'
import { motion } from "framer-motion";
import { LinearGradient } from 'react-text-gradients'

const About = () => {
  return (
    <section
        id="about"
        className="w-full bg-neutral-800 py-20 px-6 "
        >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
            {/* Gambar profil */}
            <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-40 h-40 md:w-60 md:h-60 rounded-full overflow-hidden border-4 border-gray-300 dark:border-white shadow-md"
            >
            <img
                src="/profile.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
            />
            </motion.div>

            {/* Deskripsi */}
            <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1"
            >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <LinearGradient gradient={['to left', '#17acff ,#ff68f0']}>
                    About Me
                </LinearGradient>
            </h2>
            
            <p className="text-lg leading-relaxed mb-4">
                Hello! I'm a passionate frontend developer with a love for clean UI
                design and seamless user experiences. I specialize in building modern web
                applications using <span className="font-semibold">React, TypeScript, Tailwind CSS</span> and other cutting-edge tools.
            </p>
            <p className="text-lg leading-relaxed">
                My goal is to bring ideas to life in the browser with precision, performance, and creativity.
                I'm always exploring new technologies and improving my craft.
            </p>
            </motion.div>
        </div>
    </section>
  )
}

export default About
