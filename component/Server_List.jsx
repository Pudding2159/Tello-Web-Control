'use client'
import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faCircleDot, faLink, faUser, faPlay  } from '@fortawesome/free-solid-svg-icons'
import { useRouter } from 'next/navigation';

export default function ServerList() {

    const [localAppUrl, setLocalAppUrl] = useState('');
    const router = useRouter();

    const [uuid, setUuid] = useState('')
    const [servers, setServers] = useState([])
    const [statusMap, setStatusMap] = useState({})
    const [positionMap, setPositionMap] = useState({})
    const [retry, setRetry] = useState(0)
    const [selectedServerId, setSelectedServerId] = useState(null)

    // 1) UUID один раз
    useEffect(() => {
        let id = localStorage.getItem('clientUuid')
        if (!id) {
            id = uuidv4()
            localStorage.setItem('clientUuid', id)
        }
        setUuid(id)
    }, [])

    // 2) SSE: подписка и автомат-переподключение без сброса состояния
    useEffect(() => {
        const es = new EventSource('/api/servers/stream')
        es.onmessage = (e) => {
            try {
                setServers(JSON.parse(e.data))
            } catch { }
        }
        es.onerror = () => {
            es.close()
            setTimeout(() => setRetry((r) => r + 1), 1000)
        }
        return () => es.close()
    }, [retry])

    // 3) Join Queue
    const joinServer = async (serverId) => {
        setStatusMap((m) => ({ ...m, [serverId]: 'waiting' }))
        setPositionMap((m) => ({ ...m, [serverId]: null }))

        const res = await fetch('/api/queue/join', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ uuid, serverId }),
        })
        if (!res.ok) {
            setStatusMap((m) => ({ ...m, [serverId]: 'idle' }))
            return
        }
        const { position } = await res.json()
        setPositionMap((m) => ({ ...m, [serverId]: position }))
        setStatusMap((m) => ({
            ...m,
            [serverId]: position === 1 ? 'active' : 'waiting',
        }))

        const iv = setInterval(async () => {
            const resp = await fetch(
                `/api/queue/status?uuid=${uuid}&serverId=${serverId}`
            )
            if (!resp.ok) {
                clearInterval(iv)
                return
            }
            const data = await resp.json()
            setPositionMap((m) => ({ ...m, [serverId]: data.position }))
            setStatusMap((m) => ({ ...m, [serverId]: data.status }))
            if (data.status !== 'waiting') {
                clearInterval(iv)
            }
        }, 2000)
    }

    // 4) Leave Queue
    const leaveServer = async (serverId) => {
        await fetch('/api/queue/leave', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ uuid, serverId }),
        })
        setStatusMap((m) => ({ ...m, [serverId]: 'idle' }))
        setPositionMap((m) => ({ ...m, [serverId]: null }))
    }

    const selectedServer = servers.find(s => s.serverId === selectedServerId)

    return (
        <div id = "servers" className="w-full h-full flex justify-center items-center pt-20">
            <div className='w-full max-w-5xl grid grid-cols-2 gap-10'>
                <div className="flex-1">

                    <h2 className="text-4xl font-mono">List of Servers</h2>
                    <ul className="list-none p-0 pt-10">
                        {servers.map(({ serverId, url, queueLength }) => {
                            const isSelected = serverId === selectedServerId
                            const status = statusMap[serverId] || 'idle'
                            const pos = positionMap[serverId] ?? queueLength

                            return (
                                <li
                                    key={serverId}
                                    onClick={() => setSelectedServerId(serverId)}
                                    className={`bg-slate-100 shadow-2xl w-full flex flex-col gap-2 mb-4 py-3 px-5 rounded-2xl border-gray-400 cursor-pointer ${isSelected ? ' border-2 border-green-400' : 'border border-gray-300'}`}
                                >

                                    <div className='w-auto flex '>
                                        <div className='flex flex-row justify-start items-center gap-2 border-green-300 border px-2 rounded-3xl py-1 bg-green-100 '>
                                            <FontAwesomeIcon icon={faCircleDot} className='text-green-500' />
                                            <p className='text-sm font-mono'>Active</p>
                                        </div>
                                    </div>
                                    <div className='flex flex-row justify-start items-center  gap-3'>
                                        <p className='text-2xl font-mono'>Server | Id:{serverId.slice(0, 10)}</p>

                                    </div>


                                    <div className='flex flex-row justify-start items-center  gap-3'>
                                        <FontAwesomeIcon icon={faLocationDot} />
                                        <p className='text-md font-semibold'>Local server - Košice, Slovakia</p>
                                    </div>


                                   

                                    <div className="flex flex-row justify-start items-center text-sm text-left ">
                                        <FontAwesomeIcon icon={faLink} />
                                        <p className='w-auto px-2 font-semibold '> {url}</p>
                                    </div>
                                     <div className='flex flex-row justify-start items-center  gap-3 text-sm'>
                                        <FontAwesomeIcon icon={faLocationDot} />
                                        <p className=' font-semibold'>Redis server - Frankfurt, Germany</p>
                                    </div>
                                    <div className="mt-2 flex flex-row gap-3 justify-start items-center ">
                                        {status === 'idle' && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); joinServer(serverId) }}
                                                className="px-3 py-1 border rounded-xl bg-gray-500 text-white"
                                            >
                                                Connect ({queueLength} in queue)
                                            </button>
                                        )}
                                        {status === 'waiting' && (
                                            <>
                                                <span className='border px-3 py-1 rounded-2xl bg-yellow-600 text-white'>Waiting (position {pos})</span>{' '}
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); leaveServer(serverId) }}
                                                    className="px-3 py-1 border rounded-xl bg-gray-500 text-white"
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        )}
                                        {status === 'active' && (
                                            <>
                                                <span className='border px-3 py-1 rounded-full bg-green-600 text-white '>Active (you can control)</span>{' '}
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); leaveServer(serverId) }}
                                                    className="px-3 py-1 border rounded-xl bg-gray-500 text-white"
                                                >
                                                    Disconnect
                                                </button>

                                                {/* НОВАЯ КНОПКА Control */}
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        // формируем нужный путь с параметром
                                                        const target = `/controls?appUrl=${encodeURIComponent(url.trim())}`;
                                                        // открываем в новой вкладке/окне
                                                        window.open(target, '_blank', 'noopener,noreferrer');
                                                    }}
                                                    className="px-3 py-1 bg-gray-600 text-white rounded-xl flex items-center justify-center gap-2"
                                                >
                                                    <FontAwesomeIcon icon={faPlay} />
                                                    <span>Control</span>
                                                </button>
                                            </>

                                        )}
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                </div>

                {/* Правая колонка: очередь выбранного сервера */}
                <div className="flex-1 text-right border-l border-gray-300">
                    <h2 className="text-4xl font-mono">Usage Queue</h2>
                    <p className="text-xl font-mono border-b ml-20 pb-5 pt-3 border-gray-300">List of queued users:</p>

                    {selectedServer && (
                        <div className='flex justify-end'>
                            <ul className="list-none p-0 pt-4 w-auto flex flex-col gap-2 ">
                                {Array.from({ length: selectedServer.queueLength }, (_, i) => {
                                    const idx = i + 1
                                    const myPos = positionMap[selectedServer.serverId]
                                    const label = myPos === idx ? 'Your Queue' : `Another User ${idx}`
                                    return (
                                        <li
                                            key={idx}
                                            className={`text-white p-2 flex flex-row justify-center items-center gap-3 font-semibold text-md  mb-1 rounded shadow-xl  ${myPos === idx ? 'bg-green-500 ' : 'bg-slate-500'}`}
                                        >
                                            <FontAwesomeIcon icon={faUser} />
                                            {label} | Number: {idx}
                                        </li>

                                    )
                                })}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
