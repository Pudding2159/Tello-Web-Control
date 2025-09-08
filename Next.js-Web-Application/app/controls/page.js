'use client'
import React, { useState } from 'react';
import Header from '@/component/Header';
import Hero_controls from '@/component/Hero_controls';

function Page() {
    return (


        <div className='flex flex-col '>
            <Header />
            <Hero_controls />
        </div>
    )
}

export default Page;
