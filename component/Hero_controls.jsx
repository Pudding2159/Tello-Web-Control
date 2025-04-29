
'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import io from 'socket.io-client';


function Hero_controls() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const appUrl = searchParams.get('appUrl') || '';

    const [socket, setSocket] = useState(null);
    const [videoStreaming, setVideoStreaming] = useState(false);
    const [videoSrc, setVideoSrc] = useState('');
    const [response, setResponse] = useState('');
    const [error, setError] = useState('');

    // Initialize WebSocket connection
    useEffect(() => {
        if (!appUrl) {
            router.replace('/');
            return;
        }

        const newSocket = io(appUrl, {
            transports: ['websocket'],
            reconnection: true,
        });

        setSocket(newSocket);

        newSocket.on('connect', () => {
            console.log('Connected via WebSocket');
        });

        newSocket.on('response', (data) => {
            if (data.status === 'error') {
                setError(data.message);
            } else {
                setResponse(data.response);
            }
        });

        newSocket.on('video_frame', (data) => {
            // prepend the data URI prefix so the <img> can render it
            setVideoSrc('data:image/jpeg;base64,' + data.image);
        });

        newSocket.on('disconnect', () => {
            console.log('WebSocket disconnected');
        });

        return () => {
            newSocket.removeAllListeners();
            newSocket.close();
        };
    }, [appUrl, router]);

    const sendCommand = (command) => {
        if (socket && socket.connected) {
            socket.emit('command', { command });
            setError('');
        } else {
            setError('Socket not connected');
        }
    };

    const toggleVideo = () => {
        if (!socket || !socket.connected) {
            setError('Socket not connected');
            return;
        }

        if (!videoStreaming) {
            socket.emit('start_video');
            setVideoStreaming(true);
        } else {
            socket.emit('stop_video');
            setVideoStreaming(false);
            setVideoSrc(''); // clear last frame
        }
        setError('');
    };


    return (
        <section>
            {/* Container */}
            <div className="mx-auto w-full max-w-7xl max-h-screen px-5 pt-10 md:pt-20 ">
                {/* Title */}
                <div className='max-w-7xl flex flex-row justify-between'>
                    <p className="text-4xl font-mono">Video Stream</p>
                    <p className="text-4xl font-mono" >Control Panel</p>
                </div>

                {/* Content */}
                <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 pt-5 ">

                    <div className='flex flex-col  justify-start items-start h-full w-full pt-5'>
                        {/* <img alt="" src="https://cdn.dribbble.com/userupload/42047401/file/original-1ede16e9804f9c5398e6e710890a95fb.gif"   className="w-full h-1/2 object-cover rounded-3xl"
                        />
                        <div className='w-full border-t mt-3'>
                            <h5 className="text-2xl font-mono pt-2">Video Quality</h5>

                            <div className='w-full grid grid-cols-4 gap-4 pt-5'>
                                <button onClick={() => sendCommand('')} className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">144p</button>
                                <button onClick={() => sendCommand('')} className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">240p</button>
                                <button onClick={() => sendCommand('')} className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">360p</button>
                                <button onClick={() => sendCommand('')} className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">480p</button>

                            </div>
                        </div> */}
                        {videoSrc ? (
                            <img
                                alt="drone video"
                                src={videoSrc}
                                className="w-full h-1/2 object-cover rounded-3xl"
                            />
                        ) : (
                            <div className="w-full h-1/2 bg-gray-200 flex items-center justify-center rounded-3xl">
                                <p className="text-gray-500">Video stream is off</p>
                            </div>
                        )}
                        <div className="w-full border-t mt-3 pt-2">
                            <h5 className="text-2xl font-mono">Video Quality</h5>
                            <div className="grid grid-cols-4 gap-4 pt-5">
                                <button className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">
                                    144p
                                </button>
                                <button className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">
                                    240p
                                </button>
                                <button className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">
                                    360p
                                </button>
                                <button className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">
                                    480p
                                </button>
                            </div>
                        </div>

                    </div>


                    {/* List */}
                    <div className="flex h-full flex-col justify-end  items-end text-end ">
                        {/* Item */}
                        <div className="mb-2 flex max-w-lg justify-center gap-4  border-b border-t border-solid border-gray-300 px-6 py-5 text-black" href="#w-tabs-0-data-w-pane-0">

                            <div className="ml-4 flex flex-col gap-2">
                                <h5 className="text-2xl font-mono">
                                    Drone Сontrol Сommands
                                </h5>
                                <div className='py-1'>
                                    <button onClick={() => sendCommand('connect')} className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">Start</button>
                                </div>
                                <div className='w-full grid grid-cols-2 gap-4 pt-1'>
                                    <button onClick={() => sendCommand('takeoff')} className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">Take Off</button>
                                    <button onClick={() => sendCommand('battery')} className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">Battery Status</button>
                                    <button onClick={() => sendCommand('land')} className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">Land</button>
                                    <button onClick={toggleVideo} className="w-full border bg-black text-white py-2 px-3 rounded-xl font-mono">{videoStreaming ? 'Stop Video' : 'Start Video'}</button>

                                </div>
                            </div>
                        </div>
                        {/* Item */}
                        <div className="mb-2 flex max-w-lg justify-center gap-4 px-6 py-5 border-b border-solid border-gray-300 text-black" >
                            <div className="ml-4 flex flex-col gap-2">
                                <h5 className="text-2xl font-mono">Response from Drone </h5>
                                <textarea
                                    readOnly
                                    rows={1}
                                    cols={50}
                                    className="text-green-600 bg-gray-200 border-gray-400 rounded-xl p-4"
                                    value={response}
                                />

                            </div>
                        </div>
                        {/* Item */}
                        <div className="mb-2 flex max-w-lg justify-center gap-4 px-6 py-5 border-b border-solid border-gray-300 text-black" >
                            <div className="ml-4 flex flex-col gap-2">
                                <h5 className="text-2xl font-mono">Errors</h5>
                                <textarea
                                    readOnly
                                    rows={1}
                                    cols={50}
                                    className="bg-gray-200 border-gray-400 rounded-xl p-4 text-red-500"
                                    value={error}
                                />
                            </div>
                        </div>
                        {/* Item */}
                        <div className="mb-8 flex max-w-lg justify-center gap-4 px-6 py-5 text-black" href="#w-tabs-0-data-w-pane-2">

                            <div className="ml-4 flex flex-col gap-2">
                                <h5 className="text-2xl font-mono">Current Used Link</h5>
                                <p className="text-md  text-gray-700 border border-blue-300 py-2 px-4 rounded-3xl">
                                    {appUrl}
                                </p>
                                <button onClick={() => router.push('/#ConnecttoDrone')} className="px-4 py-2 text-md text-gray-700 hover:text-blue-600 text-end underline ">Manually Enter Link</button>

                            </div>
                        </div>
                    </div>
                    {/* Image */}


                </div>
            </div>
        </section>
    );


}



export default Hero_controls;

