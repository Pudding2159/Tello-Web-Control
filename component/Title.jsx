'use client'
import React from 'react';
import { global } from 'styled-jsx/css';
import '../style/Fonts.css'

function Title() {
  return (
    
    
    
    <div className="w-full h-screen text-center flex flex-col justify-center">
        <div className="ascii-window fixed bottom-0 right-0 m-10 p-10 bg-white shadow-lg rounded-lg max-w-xs">
        <pre>
        =======================================
        </pre>
        <pre>
        This project was created by Mykyta
        </pre>
        <pre>
        Makhorin, a student of Technical
        </pre>
        <pre>
        University of Košice as a bachelor's
        </pre>
        <pre>
        degree work for the Department of
        </pre>
        <pre>
        Cybernetics and Artificial
        </pre>
        <pre>
        Intelligence.
        </pre>
        <pre>
        =======================================
        </pre>
        </div>

    
      <div className='max-w-[1240px] w-full h-auto mx-auto p-2 flex justify-center items-center flex-grow'>
        <div>

          <p className='uppercase text-sm tracking-widest text-[#FFB30D] font-face-Neutro'>Let's Connect</p>
          <h1 className='py-4 md:text-5xl xs:text-xl text-[#B1BDC9] font-face-Neutro'>
            Connect Your<span className="text-[#FFB30D]"> Tello Drone </span>
            using the <span className="text-[#FFB30D]"> Web-Interface</span>.
          </h1>

          <h2 className='py-4 md:text-3xl xs:text-lg text-[#B1BDC9]  font-face-Neutro'>
            Welcome to our web platform for controlling your Tello drone.
            Whether you're a novice or an experienced pilot, our platform provides
            a convenient and intuitive way to connect and control your 
            Tello drone. Let us show you how it's done!
          </h2>
          
          <p className='blink-text uppercase text-4xl tracking-widest text-[#FFB30D] mt-20 font-face-Spring'>Scroll down to get started.</p>

        </div>
      </div>
    </div>
  );
}

export default Title;
