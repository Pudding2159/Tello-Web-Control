'use client'
import React from 'react';
import { global } from 'styled-jsx/css';
import '../style/glass.css'


function Title() {
  return (



    <div className="w-full h-screen text-center flex flex-col justify-center">
      {/* <div className="ascii-window fixed bottom-0 right-0 m-10 p-10 bg-white shadow-lg rounded-lg max-w-xs">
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
      </div> */}


      <div className='w-full h-full flex justify-center items-center'>
        <div className="frosted-glass-small flex flex-col max-w-7xl h-auto rounded-3xl border-2 border-gray-800 p-4">
          {/* Hero Container */}
          <div className="mx-auto w-full max-w-7xl px-5  md:px-10 ">
            {/* Component */}
            <div className="grid items-center justify-items-start  sm:gap-20 md:gap-0 lg:grid-cols-2">
              {/* Hero Content */}
              <div className="flex flex-col">
                {/* Hero Title */}
                <h1 className="mb-4 text-4xl text-left font-bold md:text-6xl text-white">
                  Control your DJI Tello drone easily through a Web app   
                </h1>
                <div className="hidden xl:flex flex-row py-4">
                  <span className="inline-block w-3/4 h-1 bg-gray-300 rounded-full"></span>
                  <span className="inline-block w-4 h-1 ml-1 bg-gray-300 rounded-full"></span>
                  <span className="inline-block w-2 h-1 ml-1 bg-gray-300 rounded-full"></span>
                </div>
                <p className="mb-6 max-w-lg text-sm  text-left sm:text-xl md:mb-10 lg:mb-12 text-white" >
                Control your DJI Tello from any browser with ease. Just download a small app for connection, and enjoy seamless drone management at your fingertips.
                </p>

              </div>


              {/* Hero Image */}
              <img
                src="https://www.technologycafe.ie/cdn/shop/products/image_a8ef39b8-21b9-40c9-b981-3d40392d83ad_1200x1200.png?v=1633347855"
                alt=""
                className="inline-block h-full w-full max-w-2xl rounded-xl "
              />
            </div>
          </div>

          <div className="flex flex-row justify-center items-center gap-2 pb-12 text-lg">
            <a href="#Main" className="mr-5 inline-block rounded-2xl bg-white text-black duration-300 hover:text-white hover:bg-gray-600 border-2 border-gray-600 px-8 py-3 text-center font-semibold  md:mr-6 lg:mr-8"> Get Started </a>
            <a href="#Manual" className="mr-5 inline-block rounded-2xl bg-white text-black duration-300 hover:text-white hover:bg-gray-600  border-2 border-gray-600 px-8 py-3 text-center font-semibold  md:mr-6 lg:mr-8"> View Manual </a>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Title;

