// 'use client'
// import React from 'react';
// import { global } from 'styled-jsx/css';
// import '../style/glass.css'


export default function Manual() {
    return (
        <div id="Manual" className="w-full h-auto text-center flex flex-col justify-center items-center md:pb-20  z-30">

            <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
                <div className='flex w-full justify-start items-start pb-5'>
                    <p className='text-6xl font-semibold '>How its work ?</p>

                </div>
                <div className="grid gap-6 row-gap-10 lg:grid-cols-2 text-start">
                    <div className="lg:py-6 lg:pr-16">

                        <div className="flex">
                            <div className="flex flex-col items-center mr-4">
                                <div>
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg
                                            className="w-4 text-gray-600"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            viewBox="0 0 24 24"
                                        >
                                            <line
                                                fill="none"
                                                strokeMiterlimit="10"
                                                x1="12"
                                                y1="2"
                                                x2="12"
                                                y2="22"
                                            />
                                            <polyline
                                                fill="none"
                                                strokeMiterlimit="10"
                                                points="19,15 12,22 5,15"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div className="w-px h-full bg-gray-300" />
                            </div>
                            <div className="pt-1 pb-8">
                                <p className="mb-2 text-lg font-bold">Connection</p>
                                <p className="text-gray-700">
                                    Launch the web application and make sure there is a connection via LAN cable (this is a mandatory requirement)


                                </p>
                            </div>
                        </div>
                        <div className="flex">
                            <div className="flex flex-col items-center mr-4">
                                <div>
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg
                                            className="w-4 text-gray-600"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            viewBox="0 0 24 24"
                                        >
                                            <line
                                                fill="none"
                                                strokeMiterlimit="10"
                                                x1="12"
                                                y1="2"
                                                x2="12"
                                                y2="22"
                                            />
                                            <polyline
                                                fill="none"
                                                strokeMiterlimit="10"
                                                points="19,15 12,22 5,15"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div className="w-px h-full bg-gray-300" />
                            </div>
                            <div className="pt-1 pb-8">
                                <p className="mb-2 text-lg font-bold">Download</p>
                                <p className="text-gray-700">
                                    Download the application for running a local server that will provide a connection between the web service and your computer, and extract the application archive


                                </p>
                            </div>
                        </div>
                        <div className="flex">
                            <div className="flex flex-col items-center mr-4">
                                <div>
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg
                                            className="w-4 text-gray-600"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            viewBox="0 0 24 24"
                                        >
                                            <line
                                                fill="none"
                                                strokeMiterlimit="10"
                                                x1="12"
                                                y1="2"
                                                x2="12"
                                                y2="22"
                                            />
                                            <polyline
                                                fill="none"
                                                strokeMiterlimit="10"
                                                points="19,15 12,22 5,15"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div className="w-px h-full bg-gray-300" />
                            </div>
                            <div className="pt-1 pb-8">
                                <p className="mb-2 text-lg font-bold">Drone</p>
                                <p className="text-gray-700">
                                    Start the DJI Tello drone and connect it to your computer. The indicator on the drone should be flashing orange.


                                </p>
                            </div>
                        </div>
                        <div className="flex">
                            <div className="flex flex-col items-center mr-4">
                                <div>
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg
                                            className="w-4 text-gray-600"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            viewBox="0 0 24 24"
                                        >
                                            <line
                                                fill="none"
                                                strokeMiterlimit="10"
                                                x1="12"
                                                y1="2"
                                                x2="12"
                                                y2="22"
                                            />
                                            <polyline
                                                fill="none"
                                                strokeMiterlimit="10"
                                                points="19,15 12,22 5,15"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div className="w-px h-full bg-gray-300" />
                            </div>
                            <div className="pt-1 pb-8">
                                <p className="mb-2 text-lg font-bold">Sync
                                </p>
                                <p className="text-gray-700">
                                    Open Client_app from the extracted archive and enter the local server link into the input field on the website to pair the local application with the web service.


                                </p>
                            </div>
                        </div>
                        <div className="flex">
                            <div className="flex flex-col items-center mr-4">
                                <div>
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg
                                            className="w-6 text-gray-600"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <polyline
                                                fill="none"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeMiterlimit="10"
                                                points="6,12 10,16 18,8"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-1">
                                <p className="mb-2 text-lg font-bold">Control you drone</p>
                                <p className="text-gray-700" />
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <img
                            className="inset-0 object-cover object-bottom w-full rounded shadow-lg h-96 lg:absolute lg:h-full"
                            src="https://assets.superhivemarket.com/store/productimage/340132/image/99eda73827d1cfbbb55e3959d64180c9.jpg"
                            alt=""
                        />
                    </div>
                </div>
            </div>


        </div>
    );
}

// 'use client'
// import { useEffect, useState } from 'react'
// import { v4 as uuidv4 } from 'uuid'

// export default function ServerList() {
//   const [uuid, setUuid] = useState('')
//   const [servers, setServers] = useState([])
//   const [statusMap, setStatusMap] = useState({})
//   const [positionMap, setPositionMap] = useState({})
//   const [retry, setRetry] = useState(0)
//   const [selectedServerId, setSelectedServerId] = useState(null)

//   // 1) UUID один раз
//   useEffect(() => {
//     let id = localStorage.getItem('clientUuid')
//     if (!id) {
//       id = uuidv4()
//       localStorage.setItem('clientUuid', id)
//     }
//     setUuid(id)
//   }, [])

//   // 2) SSE: подписка и автомат-переподключение без сброса состояния
//   useEffect(() => {
//     const es = new EventSource('/api/servers/stream')
//     es.onmessage = (e) => {
//       try {
//         setServers(JSON.parse(e.data))
//       } catch {}
//     }
//     es.onerror = () => {
//       es.close()
//       setTimeout(() => setRetry((r) => r + 1), 1000)
//     }
//     return () => es.close()
//   }, [retry])

//   // 3) Join Queue
//   const joinServer = async (serverId) => {
//     setStatusMap((m) => ({ ...m, [serverId]: 'waiting' }))
//     setPositionMap((m) => ({ ...m, [serverId]: null }))

//     const res = await fetch('/api/queue/join', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ uuid, serverId }),
//     })
//     if (!res.ok) {
//       setStatusMap((m) => ({ ...m, [serverId]: 'idle' }))
//       return
//     }
//     const { position } = await res.json()
//     setPositionMap((m) => ({ ...m, [serverId]: position }))
//     setStatusMap((m) => ({
//       ...m,
//       [serverId]: position === 1 ? 'active' : 'waiting',
//     }))

//     const iv = setInterval(async () => {
//       const resp = await fetch(
//         `/api/queue/status?uuid=${uuid}&serverId=${serverId}`
//       )
//       if (!resp.ok) {
//         clearInterval(iv)
//         return
//       }
//       const data = await resp.json()
//       setPositionMap((m) => ({ ...m, [serverId]: data.position }))
//       setStatusMap((m) => ({ ...m, [serverId]: data.status }))
//       if (data.status !== 'waiting') {
//         clearInterval(iv)
//       }
//     }, 2000)
//   }

//   // 4) Leave Queue
//   const leaveServer = async (serverId) => {
//     await fetch('/api/queue/leave', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ uuid, serverId }),
//     })
//     setStatusMap((m) => ({ ...m, [serverId]: 'idle' }))
//     setPositionMap((m) => ({ ...m, [serverId]: null }))
//   }

//   const selectedServer = servers.find(s => s.serverId === selectedServerId)

//   return (
//     <div style={{ display: 'flex', gap: '2rem', padding: '1rem' }}>
//       {/* Левая колонка: список серверов */}
//       <div style={{ flex: 1 }}>
//         <h2>Servers</h2>
//         <ul style={{ listStyle: 'none', padding: 0 }}>
//           {servers.map(({ serverId, url, queueLength }) => {
//             const isSelected = serverId === selectedServerId
//             const status = statusMap[serverId] || 'idle'
//             const pos = positionMap[serverId] ?? queueLength

//             return (
//               <li
//                 key={serverId}
//                 onClick={() => setSelectedServerId(serverId)}
//                 style={{
//                   marginBottom: '1rem',
//                   padding: '0.5rem',
//                   border: isSelected ? '2px solid #0070f3' : '1px solid #ccc',
//                   borderRadius: '4px',
//                   cursor: 'pointer',
//                 }}
//               >
//                 <div style={{ fontWeight: isSelected ? 'bold' : 'normal' }}>
//                   {url}
//                 </div>
//                 <div style={{ marginTop: '0.5rem' }}>
//                   {status === 'idle' && (
//                     <button onClick={(e) => { e.stopPropagation(); joinServer(serverId) }}>
//                       Connect ({queueLength} in queue)
//                     </button>
//                   )}
//                   {status === 'waiting' && (
//                     <>
//                       <span>Waiting (position {pos})</span>{' '}
//                       <button onClick={(e) => { e.stopPropagation(); leaveServer(serverId) }}>
//                         Cancel
//                       </button>
//                     </>
//                   )}
//                   {status === 'active' && (
//                     <>
//                       <span>Active (you can control)</span>{' '}
//                       <button onClick={(e) => { e.stopPropagation(); leaveServer(serverId) }}>
//                         Release
//                       </button>
//                     </>
//                   )}
//                 </div>
//               </li>
//             )
//           })}
//         </ul>
//       </div>

//       {/* Правая колонка: очередь выбранного сервера */}
//       <div style={{ flex: 1 }}>
//         <h2>Queue</h2>
//         {!selectedServer && (
//           <p style={{ fontStyle: 'italic' }}>Выберите сервер, чтобы увидеть очередь</p>
//         )}
//         {selectedServer && (
//           <ul style={{ listStyle: 'none', padding: 0 }}>
//             {Array.from({ length: selectedServer.queueLength }, (_, i) => {
//               const idx = i + 1
//               const myPos = positionMap[selectedServer.serverId]
//               const label = myPos === idx ? 'you' : `user ${idx}`
//               return (
//                 <li
//                   key={idx}
//                   style={{
//                     padding: '0.5rem',
//                     backgroundColor: myPos === idx ? '#e0f7fa' : '#f9f9f9',
//                     marginBottom: '0.25rem',
//                     borderRadius: '3px',
//                   }}
//                 >
//                   {label}
//                 </li>
//               )
//             })}
//           </ul>
//         )}
//       </div>
//     </div>
//   )
// }
