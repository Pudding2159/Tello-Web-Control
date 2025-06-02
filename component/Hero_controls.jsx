'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import io from 'socket.io-client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  faArrowLeft,
  faArrowRight,
  faUndoAlt,
  faRedoAlt,
  faBatteryHalf,
  faVideo,
  faTurnDown,
  faTurnUp,
  faVideoSlash,
  faArrowDown,
  faArrowUp,
  faTowerBroadcast,
} from '@fortawesome/free-solid-svg-icons';

export default function Hero_controls() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const appUrl = searchParams.get('appUrl') || '';

  const [socket, setSocket] = useState(null);
  const [videoStreaming, setVideoStreaming] = useState(false);

  const [videoSrc, setVideoSrc] = useState('');
  const [response, setResponse] = useState('');
  const [error, setError] = useState('');

  const [videoQuality, setVideoQuality] = useState('480p');

  const [battery, setBattery] = useState('-');
  const [height, setHeight] = useState('-');
  const [speedX, setSpeedX] = useState('-');
  const [speedY, setSpeedY] = useState('-');
  const [speedZ, setSpeedZ] = useState('-');
  const [combinedSpeed, setCombinedSpeed] = useState('-');
  const [temperature, setTemperature] = useState('-');
  const [flightTime, setFlightTime] = useState('-');
  const [pitch, setPitch] = useState('-');
  const [roll, setRoll] = useState('-');
  const [yaw, setYaw] = useState('-');

  const [turnPower, setTurnPower] = useState(30);
  const [movePower, setMovePower] = useState(30);

  const videoStreamingRef = useRef(videoStreaming);
  useEffect(() => {
    videoStreamingRef.current = videoStreaming;
  }, [videoStreaming]);

  useEffect(() => {
    if (!appUrl) {
      router.replace('/');
      return;
    }
    const newSocket = io(appUrl, { transports: ['websocket'], reconnection: true });
    setSocket(newSocket);

    newSocket.on('connect', () => console.log('WebSocket connected'));
    newSocket.on('disconnect', () => console.log('WebSocket disconnected'));

    newSocket.on('response', data => {
      if (data.status === 'error') {
        setError(data.message);
      } else if (data.response) {
        setResponse(data.response);
      }
    });

    newSocket.on('video_frame', data => {
      if (videoStreamingRef.current) {
        setVideoSrc('data:image/jpeg;base64,' + data.image);
      }
    });

    newSocket.on('telemetry', data => {
      setBattery(data.battery ?? '-');
      setHeight(data.height ?? '-');
      setSpeedX(data.speed_x ?? '-');
      setSpeedY(data.speed_y ?? '-');
      setSpeedZ(data.speed_z ?? '-');
      setCombinedSpeed(data.combined_speed ?? '-');
      setTemperature(data.temperature ?? '-');
      setFlightTime(data.flight_time ?? '-');
      setPitch(data.pitch ?? '-');
      setRoll(data.roll ?? '-');
      setYaw(data.yaw ?? '-');
    });

    newSocket.on('telemetry_single', data => {
      const { key, value } = data;
      switch (key) {
        case 'battery':        setBattery(value);        break;
        case 'height':         setHeight(value);         break;
        case 'speed_x':        setSpeedX(value);         break;
        case 'speed_y':        setSpeedY(value);         break;
        case 'speed_z':        setSpeedZ(value);         break;
        case 'combined_speed': setCombinedSpeed(value);  break;
        case 'temperature':    setTemperature(value);    break;
        case 'flight_time':    setFlightTime(value);     break;
        case 'pitch':          setPitch(value);          break;
        case 'roll':           setRoll(value);           break;
        case 'yaw':            setYaw(value);            break;
        default: break;
      }
    });

    return () => newSocket.disconnect();
  }, [appUrl, router]);

  const sendCommand = cmd => {
    if (socket && socket.connected) {
      socket.emit('command', { command: cmd });
      setError('');
    } else {
      setError('Socket not connected');
    }
  };

  const startVideo = () => {
    if (socket && socket.connected) {
      socket.emit('start_video', { quality: videoQuality });
      setVideoStreaming(true);
      setError('');
    } else {
      setError('Socket not connected');
    }
  };

  const stopVideo = () => {
    if (socket && socket.connected) {
      socket.emit('stop_video');
      setVideoStreaming(false);
      setVideoSrc('');
      setError('');
    } else {
      setError('Socket not connected');
    }
  };

  const toggleVideo = () => {
    if (videoStreaming) {
      stopVideo();
    } else {
      startVideo();
    }
  };

  const applyQuality = () => {
    if (videoStreaming) {
      setResponse('Reloading video stream...');
      stopVideo();
      setTimeout(() => {
        startVideo();
      }, 500);
    }
  };

  const requestAllTelemetry = () => {
    if (socket && socket.connected) {
      socket.emit('command', { command: 'get_all_telemetry' });
      setError('');
    } else {
      setError('Socket not connected');
    }
  };

  const requestField = fieldKey => {
    if (socket && socket.connected) {
      socket.emit('command', { command: `get_${fieldKey}` });
      setError('');
    } else {
      setError('Socket not connected');
    }
  };

  const requestAllSpeed = () => {
    if (socket && socket.connected) {
      socket.emit('command', { command: 'get_speed_x' });
      socket.emit('command', { command: 'get_speed_y' });
      socket.emit('command', { command: 'get_speed_z' });
      socket.emit('command', { command: 'get_combined_speed' });
      setError('');
    } else {
      setError('Socket not connected');
    }
  };

  const fields = [
    { label: 'Battery',        value: battery       === '-' ? '-' : `${battery}%` },
    { label: 'Height',         value: height        === '-' ? '-' : `${height} cm` },
    { label: 'Speed X',        value: speedX        === '-' ? '-' : `${speedX} cm/s` },
    { label: 'Speed Y',        value: speedY        === '-' ? '-' : `${speedY} cm/s` },
    { label: 'Speed Z',        value: speedZ        === '-' ? '-' : `${speedZ} cm/s` },
    { label: 'Combined Speed', value: combinedSpeed === '-' ? '-' : `${combinedSpeed} cm/s` },
    { label: 'Temperature',    value: temperature   === '-' ? '-' : `${temperature} °C` },
    { label: 'Flight Time',    value: flightTime    === '-' ? '-' : `${flightTime} s` },
    { label: 'Pitch',          value: pitch         === '-' ? '-' : `${pitch}°` },
    { label: 'Roll',           value: roll          === '-' ? '-' : `${roll}°` },
    { label: 'Yaw',            value: yaw           === '-' ? '-' : `${yaw}°` },
  ];

  return (
    <section>
      <div className="mx-auto w-full flex flex-col max-w-screen-2xl max-h-screen px-5 pt-10 md:pt-10">
        <div className="grid items-center grid-cols-12 pt-5 justify-between gap-5">
          <div className="flex flex-col justify-start items-start h-full w-full col-span-8">
            {videoSrc ? (
              <img
                alt="drone video"
                src={videoSrc}
                className="w-full h-[520px] flex items-center justify-center rounded-xl"
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-xl">
                <p className="text-gray-500 text-3xl uppercase">Video stream is off</p>
              </div>
            )}
          </div>

          <div className="flex h-full flex-col justify-center items-center text-end col-span-4 bg-gray-100 rounded-xl p-1 border max-w-lg">
            <div className="flex w-full gap-4 px-2 py-2 border-b border-solid border-gray-300 text-black">
              <div className="flex flex-col gap-2 text-left">
                <h5 className="text-xl font-semibold text-gray-800">Response from Drone</h5>
                <textarea
                  readOnly
                  rows={1}
                  cols={45}
                  className="text-green-600 bg-gray-50 border-gray-400 border rounded-xl p-4"
                  value={response}
                />
              </div>
            </div>

            <div className="flex w-full gap-4 px-2 py-2 border-b border-solid border-gray-300 text-black">
              <div className="flex flex-col gap-2">
                <h5 className="text-xl font-semibold text-gray-800 text-left">Errors</h5>
                <textarea
                  readOnly
                  rows={1}
                  cols={45}
                  className="text-red-500 bg-gray-50 border-gray-400 border rounded-xl p-4"
                  value={error}
                />
              </div>
            </div>

            <div className="flex flex-col w-full gap-4 px-2 py-2 text-black">
              <h5 className="text-xl text-gray-800 font-semibold text-left">Settings</h5>

              <div className="flex flex-row gap-5 justify-start items-center">
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-left text-gray-600">
                    Video Quality
                  </label>
                  <select
                    value={videoQuality}
                    onChange={e => setVideoQuality(e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="360p">360p</option>
                    <option value="480p">480p</option>
                    <option value="720p">720p</option>
                    <option value="1080p">1080p</option>
                  </select>
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-600 text-left">Turn Power</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={turnPower}
                    onChange={e => setTurnPower(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-600 text-left">Move Power</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={movePower}
                    onChange={e => setMovePower(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex justify-center items-center pt-5">
                  <button
                    onClick={applyQuality}
                    className="bg-gray-200 hover:bg-gray-300 border-2 border-green-600 text-black px-4 py-2 rounded-md text-md"
                  >
                    Apply
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-2 w-full text-start">
                <p className="text-sm text-gray-700 border border-blue-300 py-2 px-4 rounded-md bg-white">
                  {appUrl}
                </p>
                <button
                  onClick={() => router.push('/#ConnecttoDrone')}
                  className="text-md text-gray-700 hover:text-blue-600 underline text-start"
                >
                  Manually Enter Link
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Нижний раздел: управление дроном + телеметрия */}
        <div className="grid items-center grid-cols-5 pt-8 justify-between gap-10">
          <div className="flex h-full flex-col justify-center items-center text-end bg-gray-100 border rounded-xl col-span-1">
            <img
              src="https://se-cdn.djiits.com/tpc/uploads/carousel/image/5809969aa387a06a0522450e1749f2ea@ultra.jpg"
              className="rounded-3xl border-gray-400 border h-2/3 w-auto"
              alt="DJI Tello Drone"
            />
            <div className="w-full flex flex-col gap-2 pt-2 px-5 text-center">
              <div className="text-xl font-semibold text-gray-700">DJI Tello Drone</div>
            </div>
          </div>

          <div className="flex h-full flex-row justify-start items-start text-end col-span-4 bg-gray-100 border rounded-xl">
            <div className="flex flex-col justify-center items-center px-10 py-3 border-r border-gray-300">
              <div className="grid grid-cols-3 grid-rows-3 gap-0 w-40 h-40 bg-gray-900 border-blue-500 border-4 rounded-full overflow-hidden shadow-lg">
                <div />
                <button onClick={() => sendCommand('forward 50')} className="hover:bg-blue-500 rounded-3xl">
                  <span className="text-white text-2xl">↑</span>
                </button>
                <div />

                <button onClick={() => sendCommand('left 50')} className="hover:bg-blue-500 rounded-3xl">
                  <span className="text-white text-2xl">←</span>
                </button>
                <div className="bg-slate-100 border-4 border-blue-400 rounded-3xl relative">
                  <button
                    className="absolute inset-0 w-full h-full"
                    onClick={() => sendCommand('stop')}
                  />
                </div>
                <button onClick={() => sendCommand('right 50')} className="hover:bg-blue-500 rounded-3xl">
                  <span className="text-white text-2xl">→</span>
                </button>

                <div />
                <button onClick={() => sendCommand('back 50')} className="hover:bg-blue-500 rounded-3xl">
                  <span className="text-white text-2xl">↓</span>
                </button>
                <div />
              </div>

              <h2 className="font-semibold text-sm w-full text-center pb-2 py-1 text-gray-800">Movement Controls</h2>

              <div className="flex flex-row w-full text-2xl justify-center items-center pt-2">
                <button
                  onClick={() => sendCommand('ccw 50')}
                  className="flex items-center gap-2 bg-black text-white px-10 py-2 font-mono hover:bg-blue-500 rounded-tl-md rounded-bl-md border-l-4 border-t-4 border-b-4 border-blue-500"
                >
                  <FontAwesomeIcon icon={faArrowLeft} />
                </button>

                <button
                  onClick={() => sendCommand('cw 50')}
                  className="flex items-center gap-2 bg-black text-white px-10 py-2 font-mono hover:bg-blue-500 rounded-tr-md rounded-br-md border-r-4 border-t-4 border-b-4 border-blue-500"
                >
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </div>

              <h2 className="font-semibold text-sm w-full text-center py-1 text-gray-800">Rotation Controls</h2>

              <div className="flex flex-row w-full text-2xl justify-center items-center pt-1">
                <button
                  onClick={() => sendCommand('up 50')}
                  className="flex items-center gap-2 bg-black text-white px-10 py-2 font-mono hover:bg-blue-500 rounded-tl-md rounded-bl-md border-l-4 border-t-4 border-b-4 border-blue-500"
                >
                  <FontAwesomeIcon icon={faArrowUp} />
                </button>

                {/* Down */}
                <button
                  onClick={() => sendCommand('down 50')}
                  className="flex items-center gap-2 bg-black text-white px-10 py-2 font-mono hover:bg-blue-500 rounded-tr-md rounded-br-md border-r-4 border-t-4 border-b-4 border-blue-500"
                >
                  <FontAwesomeIcon icon={faArrowDown} />
                </button>
              </div>

              <h2 className="font-semibold text-sm w-full text-center text-gray-800">Height Controls</h2>
            </div>

            <div className="ml-4 flex flex-col gap-2 p-4 border-r border-gray-300 pr-5">
              <h5 className="text-2xl font-semibold text-left text-gray-800">Base Сontrol Сommands</h5>
              <div className="py-1 w-full">
                <button
                  onClick={() => sendCommand('connect')}
                  className="w-full flex items-center justify-center bg-gray-800 text-white py-2 gap-4 rounded-md font-mono hover:bg-gray-600 border-4 border-blue-500"
                >
                  <span>Start</span>
                  <FontAwesomeIcon icon={faTowerBroadcast} />
                </button>
              </div>
              <div className="w-full grid grid-cols-2 gap-4 pt-1">
                <button
                  onClick={() => sendCommand('takeoff')}
                  className="w-full flex items-center justify-center gap-2 bg-gray-800 text-white py-2 px-3 rounded-md font-mono hover:bg-gray-600 border-2 border-blue-500"
                >
                  <FontAwesomeIcon icon={faTurnUp} />
                  <span>Take Off</span>
                </button>

                <button
                  onClick={() => sendCommand('land')}
                  className="w-full flex items-center justify-center gap-2 bg-gray-800 text-white py-2 px-3 rounded-md font-mono hover:bg-gray-600 border-2 border-blue-500"
                >
                  <FontAwesomeIcon icon={faTurnDown} />
                  <span>Land</span>
                </button>

                <button
                  onClick={() => requestField('battery')}
                  className="w-full flex items-center justify-center gap-2 bg-gray-800 text-white py-2 px-3 rounded-md font-mono hover:bg-gray-600 border-2 border-blue-500"
                >
                  <FontAwesomeIcon icon={faBatteryHalf} />
                  <span>Battery Status</span>
                </button>

                <button
                  onClick={toggleVideo}
                  className="w-full flex items-center justify-center gap-2 bg-gray-800 text-white py-2 px-3 rounded-md font-mono hover:bg-gray-600 border-2 border-blue-500"
                >
                  <FontAwesomeIcon icon={videoStreaming ? faVideoSlash : faVideo} />
                  <span>{videoStreaming ? 'Stop Video' : 'Start Video'}</span>
                </button>

                <button
                  onClick={() => sendCommand('flip l')}
                  className="w-full bg-gray-800 text-white py-2 px-3 rounded-md font-mono border-2 border-blue-500 hover:bg-gray-600"
                >
                  <FontAwesomeIcon icon={faUndoAlt} /> Flip Left
                </button>
                <button
                  onClick={() => sendCommand('flip r')}
                  className="w-full bg-gray-800 text-white py-2 px-3 rounded-md font-mono border-2 border-blue-500 hover:bg-gray-600"
                >
                  <FontAwesomeIcon icon={faRedoAlt} /> Flip Right
                </button>
              </div>
            </div>

            <div className="max-w-md text-left p-4 pl-6">
              <h5 className="text-2xl font-semibold text-gray-800 mb-6">Telemetry</h5>

              <div className="flex flex-wrap gap-1 mb-2 text-sm">
                <button
                  onClick={requestAllTelemetry}
                  className="bg-gray-800 hover:bg-gray-700 border-4 border-blue-600 text-white px-4 py-2 rounded-md uppercase"
                >
                  Get all data
                </button>
                <button
                  onClick={() => requestField('battery')}
                  className="bg-gray-800 text-white px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  Battery
                </button>
                <button
                  onClick={() => requestField('height')}
                  className="bg-gray-800 text-white px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  Height
                </button>
                <button
                  onClick={requestAllSpeed}
                  className="bg-gray-800 text-white px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  Speed
                </button>
                <button
                  onClick={() => requestField('temperature')}
                  className="bg-gray-800 text-white px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  Temp
                </button>
                <button
                  onClick={() => requestField('flight_time')}
                  className="bg-gray-800 text-white px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  Flight Time
                </button>
                <button
                  onClick={() => requestField('pitch')}
                  className="bg-gray-800 text-white px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  Pitch
                </button>
                <button
                  onClick={() => requestField('roll')}
                  className="bg-gray-800 text-white px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  Roll
                </button>
                <button
                  onClick={() => requestField('yaw')}
                  className="bg-gray-800 text-white px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  Yaw
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-black pt-2">
                {fields.map(({ label, value }) => (
                  <div key={label} className="flex flex-col">
                    <span className="text-md font-semibold text-blue-700">{label}</span>
                    <span className="text-md font-bold text-green-500">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
