'use client'
import React from 'react';

function DroneControl() {
  const sendCommand = (command) => {
    fetch('https://42e1-147-232-180-101.ngrok.io/command', {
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
    fetch('https://42e1-147-232-180-101.ngrok.io/start-video', {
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
