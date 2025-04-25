

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBolt,
  faCog,
  faDatabase,
  faTasks,
  faRocket,
  faSlidersH,
  faBug,
  faShareAlt,
} from '@fortawesome/free-solid-svg-icons'
function Main() {
  const [localAppUrl, setLocalAppUrl] = useState('');
  const router = useRouter();

  const handleConnect = () => {
    if (localAppUrl.trim()) {
      router.push(`/controls?appUrl=${encodeURIComponent(localAppUrl.trim())}`);
    } else {
      alert('Please enter a valid URL.');
    }
  };

  return (




    <div id="Main" className="h-full flex flex-col  justify-center items-center  text-black z-30">

      <div className="h-full px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        {/* <div className='flex w-full justify-start items-start pb-10'>
          <p className='text-5xl font-semibold '>Select a connection method</p>

        </div> */}
        <div className="h-full grid gap-8 row-gap-5 md:grid-cols-2">
          <div className="relative p-px overflow-hidden  border shadow-2xl">
            <div className="relative flex flex-col lg:flex-row h-full  bg-white rounded-sm">
              <div className="flex-none w-1/4 h-full flex items-center justify-center">
                <img
                  src="https://img.freepik.com/premium-photo/3d-illustration-man-standing-server-rack_14117-978230.jpg?ga=GA1.1.634951443.1737852675&semt=ais_hybrid&w=740"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between flex-grow p-5">
                <h6 className="mb-2 font-bold text-4xl">
                  With Automatic Connection
                </h6>
                <ul className="list-none space-y-2 mt-2">
                  <li className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faBolt} />
                    <span>No direct server access required-connection happens automatically.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faCog} />
                    <span>Simplified setup with no manual URL entry.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faDatabase} />
                    <span>Centralized management through a unified API.</span>
                  </li>
                </ul>
                <a
                  type="submit"
                  href="servers"
                  className="flex flex-row gap-3 items-center justify-center h-12 w-1/2 mt-5 px-6 mr-6 font-medium  text-white bg-black rounded-xl"
                >
                  <p>Start Connection </p>
                </a>

              </div>
            </div>
          </div>
          <div className="relative p-px overflow-hidden border shadow-2xl">
            <div className="relative flex flex-col lg:flex-row h-full  bg-white rounded-sm">
              <div className="flex-none w-32 h-full flex items-center justify-center">
                <img
                  src="https://img.freepik.com/premium-photo/3d-two-hands-are-typing-light-blue-laptop_1008419-10685.jpg?ga=GA1.1.634951443.1737852675&semt=ais_hybrid&w=740"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between flex-grow p-5">
                <div className='relative z-30'>
                  <h6 className="mb-4 font-bold text-4xl">
                    With Manual Connection by Link
                  </h6>
                  <ul className="list-none space-y-2 mt-2">
                    <li className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faRocket} />
                      <span>Faster connection no database lookup or API roundtrip.</span>
                    </li>

                    <li className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faBug} />
                      <span>Ideal for local testing and debugging without backend.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faShareAlt} />
                      <span>Easy to share direct links with team members.</span>
                    </li>
                  </ul>
                </div>
                <a
                  href="#ConnecttoDrone"
                  type="submit"
                  className="flex flex-row gap-3 items-center justify-center h-12 w-1/2 mt-5 px-6 mr-6 font-medium  text-white bg-black rounded-xl"
                >
                  <p>Enter Link and Start</p>

                </a>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div id="Download" className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20 ">
        <div className="flex flex-col max-w-screen-lg overflow-hidden bg-white border rounded lg:flex-row sm:mx-auto shadow-xl">

          <div className="relative lg:w-1/3">
            <img
              src="https://img.freepik.com/free-psd/3d-rendering-ui-icon_23-2149182284.jpg?t=st=1745156304~exp=1745159904~hmac=b9b99b19a7784d022a08abc107206aaf78fde5283fd35825c56e099b5ed197f7&w=740"
              alt=""
              className="object-cover w-full  h-full"
            />
          </div>

          <div className="flex flex-col justify-center p-8 bg-white lg:p-16 lg:pl-10 lg:w-2/3">
            <div>
              <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-teal-900 uppercase rounded-full bg-teal-accent-400">
                for the device
              </p>
            </div>
            <h5 className="mb-3 text-3xl font-extrabold leading-none sm:text-4xl">
              Download and Connect Devices
            </h5>
            <p className="mb-5 text-gray-800">
              Copy here the link received from the application, this link will be used to connect to the drone and also to transfer data.
            </p>

            <div className="flex w-full gap-3 items-center">
              <button
                type="submit"
                className="flex flex-row gap-3 items-center justify-center h-12 px-6 mr-6 font-medium  text-white bg-black rounded-xl"
              >
                <p>For Windows</p>
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Windows_logo_-_2012.svg/1024px-Windows_logo_-_2012.svg.png" alt="" className='h-5 w-5' />
              </button>
              <button
                type="submit" id="ConnecttoDrone"
                className="flex flex-row gap-3 items-center justify-center h-12 px-6 mr-6 font-medium  text-white bg-black rounded-xl"
              >
                <p>
                  For RasberryPi OS
                </p>
                <img src="https://cdn3.iconfinder.com/data/icons/logos-and-brands-adobe/512/272_Raspberry_Pi-512.png" alt="" className='h-6 w-6' />
              </button>

            </div>
          </div>

        </div>
      </div>


      <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-10 " >

        <div className="flex flex-col max-w-screen-lg bg-white border rounded lg:flex-row sm:mx-auto shadow-xl">

          <div className="flex flex-col justify-center p-8 bg-white lg:py-12 lg:pl-10 lg:w-2/3 h-auto">
            <div>
              <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-teal-900 uppercase rounded-full bg-teal-accent-400">
                for the web
              </p>
            </div>
            <h5 className="mb-3 text-3xl font-extrabold leading-none sm:text-4xl">
              Connect the Web and Drone
            </h5>
            <p className="mb-5 text-gray-800">
              To connect to the drone, get a link to connect from the TelloWeb app that you can download to your device, after receiving the link, paste it into the field and press button.
            </p>

            <div className="py-3">
              <input
                type="text"
                placeholder="Enter the URL of the local application"
                value={localAppUrl}
                onChange={(e) => setLocalAppUrl(e.target.value)}
                className=" bg-gray-200 text-black rounded-sm p-2 text-left w-full font-mono hover:border-blue-500 border-2 border-gray-500"
              />
            </div>

            <div className="flex w-full gap-3 items-center">
              <button
                onClick={handleConnect}

                type="submit"
                className="flex items-center justify-center h-12 px-6 mr-6 font-medium  text-white bg-black rounded-xl"
              >
                Use This Link to Connect
              </button>


            </div>
          </div>

          <div className="relative lg:w-1/3">
            <img
              src="https://img.freepik.com/free-psd/technology-icon-rendering_23-2150613835.jpg?t=st=1745156355~exp=1745159955~hmac=b5f0625c852721a97801957024ee2b7fe8569e491607ded00058c34626e1e13a&w=740"
              alt=""
              className="object-cover w-full  h-full"
            />

          </div>

        </div>

      </div>

    </div>

  );
}

export default Main;
