'use client'
import React, { useState } from 'react';

function DroneControl() {
  const [videoStreaming, setVideoStreaming] = useState(false);

  const sendCommand = (command) => {
    fetch('https://a8b7-147-232-180-60.ngrok.io/command', {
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

  return (
    <div>
      <button onClick={() => sendCommand('takeoff')}>Взлет</button>
      <button onClick={() => sendCommand('land')}>Посадка</button>
      <button onClick={toggleVideoStream}>{videoStreaming ? 'Остановить' : 'Начать'} Трансляцию Видео</button>
      {/* Добавьте здесь другие кнопки для команд */}
      {videoStreaming && <img src="https://a8b7-147-232-180-60.ngrok.io/video" alt="Video Stream" />}
    </div>
  );
}

export default DroneControl;

