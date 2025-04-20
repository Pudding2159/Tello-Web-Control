'use client'
import React from 'react';
import { global } from 'styled-jsx/css';
import '../style/glass.css'


function Title() {


  return (
    <div className="h-full ">

      <div className="absolute inset-0 -z-10 h-full w-full bg-white" style={{ zIndex: 0 }} >
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_0.1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_0.1px)] bg-[size:35px_35px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_10%,transparent_160%)]">
          {/* <div className="absolute bottom-0 left-0 right-0 top-0  bg-[radial-gradient(circle_700px_at_50%_400px,#C9EBFF,transparent)]" /> */}
        </div>
      </div>


      <div className="relative mx-auto w-full max-w-7xl px-10 py-16 md:px-8 md:py-20" id="Home">
        {/* Component */}
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-16">
          <div className='sm:max-w-2xl w-auto'>
            {/* Title */}
            <h1 className="mb-4 text-4xl font-bold md:text-5xl md:leading-tight">
              Control your DJI Tello drone using WEB
            </h1>

            <p className="mb-6 max-w-lg text-md md:text-xl text-gray-700 lg:mb-8">
              Control your DJI Tello from any browser with ease. Just download a small app for connection, and enjoy seamless drone management at your fingertips.
            </p>
            {/* Button */}
            <div className="mb-6 flex items-stretch md:mb-10 lg:mb-12">
              <a href="#ConnecttoDrone" className="mr-5 rounded-xl bg-black px-8 py-4 text-center font-semibold text-white md:mr-6 lg:mr-8">
                Get Started
              </a>
              <a href="#Manual" className="flex items-center justify-center rounded-lg  border-2 border-black bg-gray-100 px-6 py-3 text-center font-bold">
                View Manual
              </a>
            </div>

            <p className="py-1 text-sm uppercase font-bold">
              Compatible with
            </p>
            <div className="mt-2 grid max-w-2xl grid-cols-5 items-center gap-8 ">
              <a href="#">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d1/Raspberry_Pi_OS_Logo.png" alt="" className="inline-block " />
              </a>
              <a href="#">
                <img src="https://1000logos.net/wp-content/uploads/2017/06/Windows-Logo.png" alt="" className="inline-block" />
              </a>
              <a href="#">
                <img src="https://images.icon-icons.com/2699/PNG/512/linux_logo_icon_171222.png" alt="" className="inline-block" />
              </a>
            </div>
          </div>
          {/* Hero Image */}
          <img src="https://www.technologycafe.ie/cdn/shop/products/image_a8ef39b8-21b9-40c9-b981-3d40392d83ad_1200x1200.png?v=1633347855" alt="" className="hidden lg:flex  h-full lg:max-w-xl" />
        </div>
      </div>
    </div>
  );
}



export default Title;

