'use client'
import React, { useState } from 'react';

function Main() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [videoStreaming, setVideoStreaming] = useState(false);
  const [localAppUrl, setLocalAppUrl] = useState('');

  const sendCommand = (command) => {
    fetch(`${localAppUrl}/command`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ command }),
    })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));
  };

  const toggleVideoStream = () => {
    setVideoStreaming(!videoStreaming);
  };

  // Стиль для слайдов
  const slideStyle = "rounded-[10px] bg-[#adc2d1] shadow-[37px_37px_73px_#5a5a5a, -37px_-37px_73px_#ffffff] p-20";

  return (
    <div className="flex justify-center items-center h-screen">
      <div className={slideStyle}>
        {currentSlide === 1 && (
          <div className="flex flex-col space-y-10">
                <a
              href="/public/My_app.rar" // Путь к файлу относительно папки public
              download
              className="bg-purple-500 text-white p-2 rounded"
            >
              Download the app
            </a>
            <h1>How connect to drone and server:</h1>
            <h2>Step 1:</h2>
            <p>Download the ZIP archive. Once it's downloaded, extract (unzip) its contents onto your desktop.</p>
            <p>Then, locate and execute the file named 'Client.exe'. Make sure to grant all necessary permissions to this program.</p>
            <input
              type="text"
              placeholder="Enter the URL of the local application"
              value={localAppUrl}
              onChange={(e) => setLocalAppUrl(e.target.value)}
              className="rounded p-2 text-center"
            />
            <button
              onClick={() => setCurrentSlide(2)}
              className="bg-blue-500 text-white p-2 rounded"
            >
              Next
            </button>
          </div>
        )}

        {currentSlide === 2 && (
          <div className="flex flex-col space-y-4">
            <h2>Step 2: </h2>
            <p>Connect your drone to computer</p>
            <p>Use button to operate drone</p>
            <button
              onClick={() => sendCommand('takeoff')}
              className="bg-blue-500 text-white p-2 rounded"
            >
              UP
            </button>
            <button
              onClick={() => sendCommand('land')}
              className="bg-red-500 text-white p-2 rounded"
            >
              DOWN
            </button>
            <button
              onClick={toggleVideoStream}
              className="bg-green-500 text-white p-2 rounded"
            >
              {videoStreaming ? 'Stop' : 'Begin'} Translation
            </button>
            {videoStreaming && <img src={`${localAppUrl}/video`} alt="Video Stream" />}
            <button
              onClick={() => setCurrentSlide(1)}
              className="bg-gray-500 text-white p-2 rounded"
            >
              Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Main;
