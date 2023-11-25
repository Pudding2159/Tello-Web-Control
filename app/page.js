'use client'
import React from 'react';

function DroneControl() {
  const sendCommand = (command) => {
    fetch('https://172.30.16.1:8000/command', {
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

  return (
    <div>
      <button onClick={() => sendCommand('takeoff')}>Взлет</button>
      <button onClick={() => sendCommand('land')}>Посадка</button>
      {/* Добавьте здесь другие кнопки для команд */}
    </div>
  );
}

export default DroneControl;
