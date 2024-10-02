'use client'
import React, { useState } from 'react';
import Main from '@/component/Main';
import Title from '@/component/Title';
import Manual from '@/component/Manual'
function Page() {
  return (
    <div className='flex flex-col gap-20 md:gap-60 p-5 md:px-10'>
      <Title/>
      <Main/>
      <Manual/>

    </div>
  )
}

export default Page;
