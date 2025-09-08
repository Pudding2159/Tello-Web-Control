#!/usr/bin/env python3
import os
import uuid
import signal
import atexit
import time
import base64
from threading import Thread

import cv2
import requests
from flask import Flask
from flask_cors import CORS
from flask_socketio import SocketIO
from djitellopy import Tello
from pyngrok import ngrok, conf, exception

# --------------------------------------------
NGROK_AUTH_TOKEN = os.environ.get(
    "NGROK_AUTH_TOKEN",
    "You Token"
)
if NGROK_AUTH_TOKEN:
    conf.get_default().auth_token = NGROK_AUTH_TOKEN

SERVER_ID = os.environ.get('SERVER_ID') or str(uuid.uuid4())
BACKEND_URL = os.environ.get('BACKEND_URL', 'http://localhost:3000/')
HEARTBEAT_INTERVAL = float(os.environ.get('HEARTBEAT_INTERVAL', '80.0'))
KEEPALIVE_INTERVAL = float(os.environ.get('KEEPALIVE_INTERVAL', '5.0'))

FRAME_WIDTH  = 620
FRAME_HEIGHT = 340
JPEG_QUALITY = 30
FPS = 30

streaming = False
# --------------------------------------------

app = Flask(__name__)
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*", async_mode='eventlet')

tello = Tello()
connected = False

# -------------------- Tello --------------------
def connect_tello():
    global connected
    try:
        tello.connect()
        connected = True
        batt = tello.get_battery()
        print(f"[Tello] connected, battery: {batt}%")
        return True, batt
    except Exception as e:
        connected = False
        print("[Tello] connect failed:", e)
        return False, None
# -----------------------------------------------

# ---------------- Background loops --------------
def heartbeat_loop():
    while True:
        socketio.sleep(HEARTBEAT_INTERVAL)
        try:
            resp = requests.post(
                f"{BACKEND_URL}/api/server/heartbeat",
                json={"serverId": SERVER_ID},
                timeout=5
            )
            resp.raise_for_status()
            print(f"[Heartbeat] {SERVER_ID}")
        except Exception as e:
            print("[Heartbeat] error:", e)

def keepalive_loop():
    while True:
        time.sleep(KEEPALIVE_INTERVAL)
        if connected:
            try:
                tello.send_command_without_return('command')
            except Exception as e:
                print(f"[Keepalive] failed: {e}")
# ------------------------------------------------

@socketio.on('command')
def handle_command(data):
    cmd = data.get('command')
    if not cmd:
        socketio.emit('response', {'status': 'error', 'message': 'Command not provided'})
        return
    print(f"[WS] command → {cmd}")

    # ---------------- Connect / basic commands ----------------
    if cmd == 'connect':
        ok, batt = connect_tello()
        if ok:
            socketio.emit('response', {'response': f'Connected. Battery: {batt}%.'})
        else:
            socketio.emit('response', {'status': 'error', 'message': 'Failed to connect.'})
        return

    if not connected:
        socketio.emit('response', {'status': 'error', 'message': 'Drone not connected.'})
        return

    if cmd == 'battery':
        try:
            batt = tello.get_battery()
            socketio.emit('response', {'response': f'Battery: {batt}%.'})
        except Exception as e:
            socketio.emit('response', {'status': 'error', 'message': f'Error: {e}'})
        return

    if cmd == 'takeoff':
        try:
            tello.takeoff()
            socketio.emit('response', {'response': 'Taking off.'})
        except Exception as e:
            socketio.emit('response', {'status': 'error', 'message': f'Takeoff failed: {e}'})
        return

    if cmd == 'land':
        try:
            tello.land()
            socketio.emit('response', {'response': 'Landing.'})
        except Exception as e:
            socketio.emit('response', {'status': 'error', 'message': f'Land failed: {e}'})
        return

    parts = cmd.split()
    action = parts[0].lower()

    try:
        if action in ('up', 'down', 'left', 'right', 'forward', 'back'):
            distance = int(parts[1])
            getattr(tello, f"move_{action}")(distance)
            socketio.emit('response', {'response': f'{action.title()} {distance}cm.'})
            socketio.sleep(distance / 25.0 + 0.5)
            return

        if action in ('cw', 'ccw'):
            angle = int(parts[1])
            if action == 'cw':
                tello.rotate_clockwise(angle)
            else:
                tello.rotate_counter_clockwise(angle)
            socketio.emit('response', {'response': f'Rotate {"clockwise" if action=="cw" else "counter-clockwise"} {angle}°.'})
            socketio.sleep(angle / 90.0 * 2 + 0.5)
            return

        if action == 'flip':
            direction = parts[1].lower()
            if direction in ('l','r','f','b'):
                tello.flip(direction)
                socketio.emit('response', {'response': f'Flip {direction}.'})
                socketio.sleep(2.0)
            else:
                socketio.emit('response', {'status': 'error', 'message': 'Invalid flip direction.'})
            return
    except Exception as e:
        socketio.emit('response', {'status': 'error', 'message': f'Command failed: {e}'})
        return

    # ------------- Telemetry all -------------
    if cmd == 'get_all_telemetry':
        try:
            speed_x = tello.get_speed_x()
            speed_y = tello.get_speed_y()
            speed_z = tello.get_speed_z()
            combined_speed = int((speed_x**2 + speed_y**2 + speed_z**2) ** 0.5)

            telemetry_data = {
                'battery': tello.get_battery(),
                'height': tello.get_height(),
                'speed_x': speed_x,
                'speed_y': speed_y,
                'speed_z': speed_z,
                'combined_speed': combined_speed,
                'temperature': tello.get_temperature(),
                'flight_time': tello.get_flight_time(),
                'pitch': tello.get_pitch(),
                'roll': tello.get_roll(),
                'yaw': tello.get_yaw(),
            }
            socketio.emit('telemetry', telemetry_data)
        except Exception as e:
            socketio.emit('response', {'status': 'error', 'message': f'Error: {e}'})
        return

    # -------- Telemetry for individual values --------
    if cmd.startswith('get_'):
        try:
            key = cmd.split('_', 1)[1]
            if key == 'battery':
                val = tello.get_battery()
            elif key == 'height':
                val = tello.get_height()
            elif key == 'speed_x':
                val = tello.get_speed_x()
            elif key == 'speed_y':
                val = tello.get_speed_y()
            elif key == 'speed_z':
                val = tello.get_speed_z()
            elif key == 'combined_speed':
                sx = tello.get_speed_x()
                sy = tello.get_speed_y()
                sz = tello.get_speed_z()
                val = int((sx**2 + sy**2 + sz**2) ** 0.5)
            elif key == 'temperature':
                val = tello.get_temperature()
            elif key == 'flight_time':
                val = tello.get_flight_time()
            elif key == 'pitch':
                val = tello.get_pitch()
            elif key == 'roll':
                val = tello.get_roll()
            elif key == 'yaw':
                val = tello.get_yaw()
            else:
                socketio.emit('response', {'status': 'error', 'message': 'Unknown telemetry key.'})
                return

            socketio.emit('telemetry_single', {'key': key, 'value': val})
        except Exception as e:
            socketio.emit('response', {'status': 'error', 'message': f'Error: {e}'})
        return

    # ------------- Unknown command -------------
    socketio.emit('response', {'status': 'error', 'message': 'Unknown command.'})


@socketio.on('start_video')
def on_start_video(data=None):
    global streaming, FRAME_WIDTH, FRAME_HEIGHT

    if not connected:
        socketio.emit('response', {'status': 'error', 'message': 'Drone not connected.'})
        return

    if streaming:
        streaming = False
        time.sleep(0.3)

    quality = None
    if isinstance(data, dict) and 'quality' in data:
        quality = data['quality']

    if quality == '360p':
        FRAME_WIDTH, FRAME_HEIGHT = 480, 270
    elif quality == '480p':
        FRAME_WIDTH, FRAME_HEIGHT = 720, 480
    elif quality == '720p':
        FRAME_WIDTH, FRAME_HEIGHT = 1280, 720
    elif quality == '1080p':
        FRAME_WIDTH, FRAME_HEIGHT = 1920, 1080
    else:
        FRAME_WIDTH, FRAME_HEIGHT = 620, 340

    print(f"[WS] start_video received, quality={quality}, set {FRAME_WIDTH}x{FRAME_HEIGHT}")

    try:
        tello.streamon()
    except Exception as e:
        socketio.emit('response', {'status': 'error', 'message': f'Failed to start stream: {e}'})
        return

    streaming = True
    socketio.sleep(0.1)
    socketio.start_background_task(video_loop)
    socketio.emit('response', {'response': f'Video streaming started at {FRAME_WIDTH}x{FRAME_HEIGHT}.'})


@socketio.on('stop_video')
def on_stop_video():
    global streaming

    print("[WS] stop_video received")
    try:
        tello.streamoff()
    except:
        pass

    streaming = False
    socketio.emit('response', {'response': 'Video streaming stopped.'})


def video_loop():
    global streaming
    print("[Video] video_loop running")
    cap = tello.get_frame_read()
    encode_param = [int(cv2.IMWRITE_JPEG_QUALITY), JPEG_QUALITY]

    while True:
        if not streaming:
            print("[Video] Exiting video_loop (streaming is False)")
            break

        frame = cap.frame
        if frame is None:
            socketio.sleep(0.01)
            continue

        small = cv2.resize(frame, (FRAME_WIDTH, FRAME_HEIGHT))
        small = cv2.cvtColor(small, cv2.COLOR_BGR2RGB)

        ret, jpeg = cv2.imencode('.jpg', small, encode_param)
        if ret:
            b64 = base64.b64encode(jpeg.tobytes()).decode('ascii')
            socketio.emit('video_frame', {'image': b64})
        socketio.sleep(1.0 / FPS)

    print("[Video] video_loop terminated")


# --------------- Backend Registry ----------------
def register_server(ngrok_url: str):
    try:
        resp = requests.post(
            f"{BACKEND_URL}/api/server/register",
            json={"serverId": SERVER_ID, "url": ngrok_url},
            timeout=5
        )
        resp.raise_for_status()
        print(f"[Registry] Registered → {ngrok_url}")
    except Exception as e:
        print("[Registry] Registration error:", e)

def unregister_server():
    try:
        resp = requests.post(
            f"{BACKEND_URL}/api/server/unregister",
            json={"serverId": SERVER_ID},
            timeout=5
        )
        resp.raise_for_status()
        print(f"[Registry] Unregistered server {SERVER_ID}")
    except Exception as e:
        print("[Registry] Unregistration error:", e)

def shutdown_handler(signum, frame):
    print(f"[Signal] Received {signum}, unregistering...")
    unregister_server()
    os._exit(0)

if __name__ == '__main__':
    signal.signal(signal.SIGINT, shutdown_handler)
    signal.signal(signal.SIGTERM, shutdown_handler)
    atexit.register(unregister_server)

    NGROK_URL = "http://localhost:5000"
    try:
        ngrok.kill()
        ngrok_path = os.path.abspath("./ngrok.exe")
        if os.path.exists(ngrok_path):
            conf.get_default().ngrok_path = ngrok_path
        tunnel = ngrok.connect(5000, bind_tls=True)
        NGROK_URL = tunnel.public_url
        print(f"[ngrok] URL: {NGROK_URL}")
    except exception.PyngrokNgrokError as e:
        print(f"[ngrok] could not start tunnel (falling back to localhost): {e}")
        NGROK_URL = "http://localhost:5000"

    register_server(NGROK_URL)
    Thread(target=heartbeat_loop, daemon=True).start()
    Thread(target=keepalive_loop, daemon=True).start()

    socketio.run(app, debug=True, port=5000, use_reloader=False)
