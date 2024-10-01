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
      body: JSON.stringify({ command }), // Убедитесь, что 'command' написано правильно
    })
    .then(response => response.json())
    .then(data => {
      console.log(data);
      if (data.status === 'error') {
        alert(`Ошибка: ${data.message}`);
      } else {
        alert(`Ответ от сервера: ${data.response}`);
      }
    })
    .catch(error => console.error('Ошибка:', error));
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
              href="/My_app.rar"
              download
              className="bg-purple-500 text-white p-2 rounded"
            >
              Скачать приложение
            </a>
            <h1>Как подключиться к дрону и серверу:</h1>
            <h2>Шаг 1:</h2>
            <p>Скачайте ZIP-архив. После загрузки распакуйте его содержимое на рабочий стол.</p>
            <p>Затем найдите и запустите файл с именем 'Client.exe'. Обязательно предоставьте все необходимые разрешения этому приложению.</p>
            <input
              type="text"
              placeholder="Введите URL локального приложения"
              value={localAppUrl}
              onChange={(e) => setLocalAppUrl(e.target.value)}
              className="rounded p-2 text-center"
            />
            <button
              onClick={() => setCurrentSlide(2)}
              className="bg-blue-500 text-white p-2 rounded"
            >
              Далее
            </button>
          </div>
        )}

        {currentSlide === 2 && (
          <div className="flex flex-col space-y-4">
            <h2>Шаг 2:</h2>
            <p>Подключите ваш дрон к компьютеру</p>
            <p>Используйте кнопки для управления дроном</p>
            <button
              onClick={() => sendCommand('takeoff')}
              className="bg-blue-500 text-white p-2 rounded"
            >
              Взлет
            </button>
            <button
              onClick={() => sendCommand('land')}
              className="bg-red-500 text-white p-2 rounded"
            >
              Посадка
            </button>
            <button
              onClick={toggleVideoStream}
              className="bg-green-500 text-white p-2 rounded"
            >
              {videoStreaming ? 'Остановить' : 'Начать'} трансляцию
            </button>
            {videoStreaming && (
              <img
                src={`${localAppUrl}/video`}
                alt="Видео трансляция"
                className="mt-4"
              />
            )}
            <button
              onClick={() => setCurrentSlide(1)}
              className="bg-gray-500 text-white p-2 rounded"
            >
              Назад
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Main;

