'use client'
import React from 'react';
import { global } from 'styled-jsx/css';
import '../style/glass.css'


function Manual() {
    return (



        <div  id = "Manual" className="w-full h-auto text-center flex flex-col justify-center items-center md:pb-20 ">

            <div className="frosted-glass-small max-w-7xl flex flex-col h-auto rounded-3xl border-2 border-gray-800">
                <div className="mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between">

                    <div className="text-center md:pt-10">
                        <p className="mt-4 text-2xl leading-7 text-white font-extrabold uppercase">
                            Manual
                        </p>
                        <h3 className="text-3xl sm:text-6xl leading-normal font-extrabold tracking-tight text-white mt-3">
                            How it <span className="text-white">Works?</span>
                        </h3>

                    </div>

                    <div className="mt-20 px-16">
                        <ul className="px-5 md:mx-20 md:pt-5">
                            <li className=" bg-gray-100 p-5 pb-10 text-center mb-20 rounded-xl">
                                <div className="flex flex-col items-center">
                                    <div className="flex-shrink-0 relative top-0 -mt-16">
                                        <div
                                            className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-900 text-white border-4 border-white text-xl font-semibold">
                                            1
                                        </div>
                                    </div>
                                    <div className="mt-4 ">
                                        <h4 className="text-lg leading-6 font-semibold text-gray-900">Connection</h4>
                                        <p className="mt-2 text-base leading-6 text-gray-500 ">
                                            Launch the web application and make sure there is a connection via LAN cable (this is a mandatory requirement)
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li className=" bg-gray-100 p-5 pb-10 text-center mb-20 rounded-xl">
                                <div className="flex flex-col items-center">
                                    <div className="flex-shrink-0 relative top-0 -mt-16">
                                        <div
                                            className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-900 text-white border-4 border-white text-xl font-semibold">
                                            2
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <h4 className="text-lg leading-6 font-semibold text-gray-900">Download</h4>
                                        <p className="mt-2 text-base leading-6 text-gray-500">
                                            Download the application for running a local server that will provide a connection between the web service and your computer, and extract the application archive
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li className=" bg-gray-100 p-5 pb-10 text-center mb-20 rounded-xl">
                                <div className="flex flex-col items-center">
                                    <div className="flex-shrink-0 relative top-0 -mt-16">
                                        <div
                                            className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-900 text-white border-4 border-white text-xl font-semibold">
                                            3
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <h4 className="text-lg leading-6 font-semibold text-gray-900">Drone</h4>
                                        <p className="mt-2 text-base leading-6 text-gray-500">
                                            Start the DJI Tello drone and connect it to your computer. The indicator on the drone should be flashing orange.
                                        </p>
                                    </div>
                                </div>
                            </li>

                            <li className=" bg-gray-100 p-5 pb-10 text-center mb-20 rounded-xl">
                                <div className="flex flex-col items-center">
                                    <div className="flex-shrink-0 relative top-0 -mt-16">
                                        <div
                                            className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-900 text-white border-4 border-white text-xl font-semibold">
                                            4
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <h4 className="text-lg leading-6 font-semibold text-gray-900">Sync</h4>
                                        <p className="mt-2 text-base leading-6 text-gray-500">
                                            Open Client_app from the extracted archive and enter the local server link into the input field on the website to pair the local application with the web service.
                                        </p>
                                    </div>
                                </div>
                            </li>

                            <li className=" bg-gray-100 p-5 pb-10 text-center mb-20 rounded-xl">
                                <div className="flex flex-col items-center">
                                    <div className="flex-shrink-0 relative top-0 -mt-16">
                                        <div
                                            className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-900 text-white border-4 border-white text-xl font-semibold">
                                            5
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <h4 className="text-lg leading-6 font-semibold text-gray-900">Control</h4>
                                        <p className="mt-2 text-base leading-6 text-gray-500">
                                            Done! You can now control your Tello drone through the web application.
                                        </p>
                                    </div>
                                </div>
                            </li>



                        </ul>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Manual;
