// 'use client'
// import React from 'react';
// import { global } from 'styled-jsx/css';
// import '../style/glass.css'


// function Manual() {
//     return (
//         <div id="Manual" className="w-full h-auto text-center flex flex-col justify-center items-center md:pb-20  z-30">

//             <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
//                 <div className='flex w-full justify-start items-start pb-5'>
//                     <p className='text-6xl font-semibold '>How its work ?</p>

//                 </div>
//                 <div className="grid gap-6 row-gap-10 lg:grid-cols-2 text-start">
//                     <div className="lg:py-6 lg:pr-16">

//                         <div className="flex">
//                             <div className="flex flex-col items-center mr-4">
//                                 <div>
//                                     <div className="flex items-center justify-center w-10 h-10 border rounded-full">
//                                         <svg
//                                             className="w-4 text-gray-600"
//                                             stroke="currentColor"
//                                             strokeWidth="2"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             viewBox="0 0 24 24"
//                                         >
//                                             <line
//                                                 fill="none"
//                                                 strokeMiterlimit="10"
//                                                 x1="12"
//                                                 y1="2"
//                                                 x2="12"
//                                                 y2="22"
//                                             />
//                                             <polyline
//                                                 fill="none"
//                                                 strokeMiterlimit="10"
//                                                 points="19,15 12,22 5,15"
//                                             />
//                                         </svg>
//                                     </div>
//                                 </div>
//                                 <div className="w-px h-full bg-gray-300" />
//                             </div>
//                             <div className="pt-1 pb-8">
//                                 <p className="mb-2 text-lg font-bold">Connection</p>
//                                 <p className="text-gray-700">
//                                     Launch the web application and make sure there is a connection via LAN cable (this is a mandatory requirement)


//                                 </p>
//                             </div>
//                         </div>
//                         <div className="flex">
//                             <div className="flex flex-col items-center mr-4">
//                                 <div>
//                                     <div className="flex items-center justify-center w-10 h-10 border rounded-full">
//                                         <svg
//                                             className="w-4 text-gray-600"
//                                             stroke="currentColor"
//                                             strokeWidth="2"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             viewBox="0 0 24 24"
//                                         >
//                                             <line
//                                                 fill="none"
//                                                 strokeMiterlimit="10"
//                                                 x1="12"
//                                                 y1="2"
//                                                 x2="12"
//                                                 y2="22"
//                                             />
//                                             <polyline
//                                                 fill="none"
//                                                 strokeMiterlimit="10"
//                                                 points="19,15 12,22 5,15"
//                                             />
//                                         </svg>
//                                     </div>
//                                 </div>
//                                 <div className="w-px h-full bg-gray-300" />
//                             </div>
//                             <div className="pt-1 pb-8">
//                                 <p className="mb-2 text-lg font-bold">Download</p>
//                                 <p className="text-gray-700">
//                                     Download the application for running a local server that will provide a connection between the web service and your computer, and extract the application archive


//                                 </p>
//                             </div>
//                         </div>
//                         <div className="flex">
//                             <div className="flex flex-col items-center mr-4">
//                                 <div>
//                                     <div className="flex items-center justify-center w-10 h-10 border rounded-full">
//                                         <svg
//                                             className="w-4 text-gray-600"
//                                             stroke="currentColor"
//                                             strokeWidth="2"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             viewBox="0 0 24 24"
//                                         >
//                                             <line
//                                                 fill="none"
//                                                 strokeMiterlimit="10"
//                                                 x1="12"
//                                                 y1="2"
//                                                 x2="12"
//                                                 y2="22"
//                                             />
//                                             <polyline
//                                                 fill="none"
//                                                 strokeMiterlimit="10"
//                                                 points="19,15 12,22 5,15"
//                                             />
//                                         </svg>
//                                     </div>
//                                 </div>
//                                 <div className="w-px h-full bg-gray-300" />
//                             </div>
//                             <div className="pt-1 pb-8">
//                                 <p className="mb-2 text-lg font-bold">Drone</p>
//                                 <p className="text-gray-700">
//                                     Start the DJI Tello drone and connect it to your computer. The indicator on the drone should be flashing orange.


//                                 </p>
//                             </div>
//                         </div>
//                         <div className="flex">
//                             <div className="flex flex-col items-center mr-4">
//                                 <div>
//                                     <div className="flex items-center justify-center w-10 h-10 border rounded-full">
//                                         <svg
//                                             className="w-4 text-gray-600"
//                                             stroke="currentColor"
//                                             strokeWidth="2"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             viewBox="0 0 24 24"
//                                         >
//                                             <line
//                                                 fill="none"
//                                                 strokeMiterlimit="10"
//                                                 x1="12"
//                                                 y1="2"
//                                                 x2="12"
//                                                 y2="22"
//                                             />
//                                             <polyline
//                                                 fill="none"
//                                                 strokeMiterlimit="10"
//                                                 points="19,15 12,22 5,15"
//                                             />
//                                         </svg>
//                                     </div>
//                                 </div>
//                                 <div className="w-px h-full bg-gray-300" />
//                             </div>
//                             <div className="pt-1 pb-8">
//                                 <p className="mb-2 text-lg font-bold">Sync
//                                 </p>
//                                 <p className="text-gray-700">
//                                     Open Client_app from the extracted archive and enter the local server link into the input field on the website to pair the local application with the web service.


//                                 </p>
//                             </div>
//                         </div>
//                         <div className="flex">
//                             <div className="flex flex-col items-center mr-4">
//                                 <div>
//                                     <div className="flex items-center justify-center w-10 h-10 border rounded-full">
//                                         <svg
//                                             className="w-6 text-gray-600"
//                                             stroke="currentColor"
//                                             viewBox="0 0 24 24"
//                                         >
//                                             <polyline
//                                                 fill="none"
//                                                 strokeWidth="2"
//                                                 strokeLinecap="round"
//                                                 strokeLinejoin="round"
//                                                 strokeMiterlimit="10"
//                                                 points="6,12 10,16 18,8"
//                                             />
//                                         </svg>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="pt-1">
//                                 <p className="mb-2 text-lg font-bold">Control you drone</p>
//                                 <p className="text-gray-700" />
//                             </div>
//                         </div>
//                     </div>
//                     <div className="relative">
//                         <img
//                             className="inset-0 object-cover object-bottom w-full rounded shadow-lg h-96 lg:absolute lg:h-full"
//                             src="https://assets.superhivemarket.com/store/productimage/340132/image/99eda73827d1cfbbb55e3959d64180c9.jpg"
//                             alt=""
//                         />
//                     </div>
//                 </div>
//             </div>


//         </div>
//     );
// }

// export default Manual;

'use client'
import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

export default function QueueManager() {
    const [uuid, setUuid] = useState('')
    const [status, setStatus] = useState('idle')  // idle, waiting, active
    const [position, setPosition] = useState(null)

    // 1) При монтировании генерируем или читаем UUID
    useEffect(() => {
        let id = localStorage.getItem('clientUuid')
        if (!id) {
            id = uuidv4()
            localStorage.setItem('clientUuid', id)
        }
        setUuid(id)
    }, [])

    // 2) Функция «Встать в очередь»
    const joinQueue = async () => {
        const res = await fetch('/api/queue/join', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ uuid }),
        })
        // 1) Смотрите статус
        console.log('/api/queue/join status:', res.status, res.statusText)

        // 2) Попробуйте сначала прочитать как текст
        const text = await res.text()
        console.log('/api/queue/join raw body:', text)

        let data
        try {
            data = JSON.parse(text)
        } catch (err) {
            console.error('Failed to parse JSON:', err)
            return
        }

        // 3) Работаем с данными
        const { position: pos } = data
        setPosition(pos)
        setStatus('waiting')
        setPosition(pos)
        setStatus('waiting')
    }

    // 3) Периодический опрос статуса
    useEffect(() => {
        if (status === 'idle') return
        const iv = setInterval(async () => {
            const res = await fetch(`/api/queue/status?uuid=${uuid}`)
            const data = await res.json()
            setStatus(data.status)
            setPosition(data.position)
            if (data.status === 'active') clearInterval(iv)
        }, 2000)
        return () => clearInterval(iv)
    }, [uuid, status])

    // 4) Функция «Выйти из очереди»
    const leaveQueue = async () => {
        await fetch('/api/queue/leave', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ uuid }),
        })
        setStatus('idle')
        setPosition(null)
    }

    return (
        <div>
            <p>Your UUID: <code>{uuid}</code></p>

            {status === 'idle' && (
                <button onClick={joinQueue}>Join Queue</button>
            )}

            {(status === 'waiting' || status === 'active') && (
                <>
                    <p>Status: {status} {position && `(position ${position})`}</p>
                    <button onClick={leaveQueue}>Leave Queue</button>
                </>
            )}
        </div>
    )
}

