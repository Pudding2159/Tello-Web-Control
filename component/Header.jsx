'use client';

import React from 'react'
import { useRouter } from 'next/navigation';

function Header() {

    const router = useRouter();

    return (
        <div className="sticky top-4 inset-x-0 flex flex-wrap md:justify-start md:flex-nowrap z-50 w-full before:absolute before:inset-0 before:max-w-5xl before:mx-2 lg:before:mx-auto before:rounded-xl before:bg-gray-300/50 border-black   before:backdrop-blur-md" >
            <nav className="relative max-w-5xl w-full py-2.5 px-10 lg:px-5 md:flex md:items-center md:justify-between md:py-0 lg:mx-auto border-black ">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        {/* Logo */}
                        <div className='flex flex-row justify-center items-center gap-2'>
                            {/* <img src="https://www.svgrepo.com/show/196297/drone.svg" className="h-7 w-7" /> */}
                            <button onClick={() => router.push('/#Home')} className='font-mono text-2xl text-black'>TelloWeb</button>
                        </div>


                    </div>

                    <div className="md:hidden">
                        <button type="button" className="hs-collapse-toggle size-8 p-1 flex justify-center items-center text-sm font-semibold rounded-lg bg-neutral-800 text-white disabled:opacity-50 disabled:pointer-events-none" id="hs-navbar-floating-dark-collapse" aria-expanded="false" aria-controls="hs-navbar-floating-dark" aria-label="Toggle navigation" data-hs-collapse="#hs-navbar-floating-dark">
                            <svg className="hs-collapse-open:hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" x2="21" y1="6" y2="6" /><line x1="3" x2="21" y1="12" y2="12" /><line x1="3" x2="21" y1="18" y2="18" /></svg>
                            <svg className="hs-collapse-open:block hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </button>
                    </div>
                </div>

                {/* Collapse */}
                <div id="hs-navbar-floating-dark" className="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow md:block" aria-labelledby="hs-navbar-floating-dark-collapse">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-y-3 py-2 md:py-0 md:ps-7">
                        <div className="px-4 py-4">
                            <a className="pe-3 ps-px sm:px-3 md:py-4 text-sm text-black hover:text-blue-800 focus:outline-hidden focus:text-neutral-300" href="#Home" aria-current="page">Home</a>
                            <a className="pe-3 ps-px sm:px-3 md:py-4 text-sm text-black hover:text-blue-800  focus:outline-hidden focus:text-neutral-300" href="#Download">Download</a>
                            <a className="pe-3 ps-px sm:px-3 md:py-4 text-sm text-black hover:text-blue-800 focus:outline-hidden focus:text-neutral-300" href="#ConnecttoDrone">Сonnect to Drone</a>
                            <a className="pe-3 ps-px sm:px-3 md:py-4 text-sm text-black hover:text-blue-800  focus:outline-hidden focus:text-neutral-300" href="#Manual">Manual</a>

                        </div>

                        <div>
                            <a className="group inline-flex items-center gap-x-2 py-2 px-3 bg-gray-800 font-medium text-sm text-white rounded-xl focus:outline-hidden" href="../templates/agency/index.html#contact">
                                Start Registration
                            </a>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Header