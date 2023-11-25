'use client'
import React from 'react';

function DroneControl() {
  const sendCommand = (command) => {
    fetch('https://8d68-147-232-180-101.ngrok.io/command', {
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
