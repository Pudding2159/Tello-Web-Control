'use client'
import React from 'react';

function DroneControl() {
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

  const startVideoStream = () => {
    fetch('https://a8b7-147-232-180-60.ngrok.io/start-video', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));
  };

  return (
    <div>
      <button onClick={() => sendCommand('takeoff')}>Взлет</button>
      <button onClick={() => sendCommand('land')}>Посадка</button>
      <button onClick={startVideoStream}>Начать Трансляцию Видео</button>
      {/* Добавьте здесь другие кнопки для команд */}
    </div>
  );
}

export default DroneControl;
