'use client'
import React, { useState } from 'react';
<<<<<<< HEAD
import Main from '@/component/Main';
import Title from '@/component/Title';

function Page() {
  return (
    <div>
      <Title/>
      <Main/>
=======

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
>>>>>>> a9e5d2687ddca6ab558b75594f81fcf24673c7f6
    </div>
  )
}

<<<<<<< HEAD
export default Page;
=======
export default DroneControl;


>>>>>>> a9e5d2687ddca6ab558b75594f81fcf24673c7f6
