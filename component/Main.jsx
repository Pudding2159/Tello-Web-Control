import React, { Component } from 'react';
import '../style/Fonts.css';

class Main extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentSlide: 1,
      videoStreaming: false,
      localAppUrl: ''
    };
  }

  sendCommand = (command) => {
    const { localAppUrl } = this.state;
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

  toggleVideoStream = () => {
    this.setState(prevState => ({ videoStreaming: !prevState.videoStreaming }));
  };

  renderSlide = () => {
    const { currentSlide, videoStreaming, localAppUrl } = this.state;
    if (currentSlide === 1) {
      return (
        <div className="flex flex-col space-y-6">
          <a
            href="/My_app.rar"
            download
            className="bg-purple-500 text-white py-2 px-4 rounded-lg text-center font-face-Spring"
          >
            Download the app
          </a>
          <div className="font-face-Neutro uppercase md:text-sm xs:text-xs">
            <h1>How to connect to drone and server:</h1>
            <h2>Step 1:</h2>
            <p>Download the <span className="text-[#FFB30D]">ZIP archive</span>. Once it's downloaded, extract (unzip) its contents onto your desktop.</p>
            <p>Then, locate and execute the file named 'Client.exe'. Make sure to grant all necessary permissions to this program.</p>
          </div>
          <input
            type="text"
            placeholder="Enter the URL of the local application"
            value={localAppUrl}
            onChange={(e) => this.setState({ localAppUrl: e.target.value })}
            className="border rounded py-2 px-4 text-center"
          />
          <button
            onClick={() => this.setState({ currentSlide: 2 })}
            className="bg-blue-500 text-white py-2 px-4 rounded-lg font-face-Spring"
          >
            Next
          </button>
        </div>
      );
    } else if (currentSlide === 2) {
      return (
        <div className="flex flex-col space-y-4">
          <h2 className="text-xl">Step 2:</h2>
          <p className="text-gray-700">Connect your drone to computer</p>
          <p className="text-gray-700">Use button to operate drone</p>
          <button
            onClick={() => this.sendCommand('takeoff')}
            className="bg-blue-500 text-white py-2 px-4 rounded-lg"
          >
            UP
          </button>
          <button
            onClick={() => this.sendCommand('land')}
            className="bg-red-500 text-white py-2 px-4 rounded-lg"
          >
            DOWN
          </button>
          <button
            onClick={this.toggleVideoStream}
            className="bg-green-500 text-white py-2 px-4 rounded-lg"
          >
            {videoStreaming ? 'Stop' : 'Begin'} Translation
          </button>
          {videoStreaming && <img src={`${localAppUrl}/video`} alt="Video Stream" className="mt-4 rounded-lg shadow-lg" />}
          <button
            onClick={() => this.setState({ currentSlide: 1 })}
            className="bg-gray-500 text-white py-2 px-4 rounded-lg"
          >
            Back
          </button>
        </div>
      );
    }
  };

  render() {
    const slideStyle = "rounded-2xl md:rounded-lg bg-blue-200 shadow-xl p-8";
    return (
      <div className="flex justify-center items-center h-screen">
        <div className={slideStyle}>
          {this.renderSlide()}
        </div>
      </div>
    );
  }
}

export default Main;
