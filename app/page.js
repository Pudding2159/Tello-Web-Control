'use client'
import React, { useState } from 'react';

function DroneControl() {
  const [videoStreaming, setVideoStreaming] = useState(false);
  const [localAppUrl, setLocalAppUrl] = useState(''); // Для хранения введенной ссылки

  const sendCommand = (command) => {
    fetch(`${localAppUrl}/command`, { // Используйте localAppUrl для запросов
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

  // Рендерим компоненты только если localAppUrl не пустая строка
  return (
    <div>
      <input
        type="text"
        placeholder="Введите URL локального приложения"
        value={localAppUrl}
        onChange={(e) => setLocalAppUrl(e.target.value)}
      />
      {localAppUrl && (
        <>
          <button onClick={() => sendCommand('takeoff')}>Взлет</button>
          <button onClick={() => sendCommand('land')}>Посадка</button>
          <button onClick={toggleVideoStream}>{videoStreaming ? 'Остановить' : 'Начать'} Трансляцию Видео</button>
          {/* Добавьте здесь другие кнопки для команд */}
          {videoStreaming && <img src={`${localAppUrl}/video`} alt="Video Stream" />}
        </>
      )}
    </div>
  );
}

export default DroneControl;


