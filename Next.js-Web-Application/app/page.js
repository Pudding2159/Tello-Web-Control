'use client'
import React, { useState } from 'react';
import Main from '@/component/Main';
import Title from '@/component/Title';
import Manual from '@/component/Manual'
import Header from '@/component/Header';
import Options from '@/component/Options';
function Page() {
  return (
    <div className='flex flex-col d:gap-60'>
      <Header />
      <Title />
      <Options />
      <Main />
      <Manual />
    </div>
  )
}

export default Page;
