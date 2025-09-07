#!/usr/bin/env python3
"""
Client Monitoring Agent
Collects system data and USB sensor data, sends to central server

copy and paste this in your pc  terminal to install required packages

then run it every instructons are given in the C:\Users\David raju k s\Downloads\project-bolt-sb1-duftuire\client-egent\README.md
"""

import json
import time
import socket
import platform
import psutil
import websocket
import threading
import serial
import serial.tools.list_ports
from datetime import datetime

class MonitoringAgent:
    def __init__(self, server_url="ws://your ip add:3001"):
        self.server_url = server_url
        self.client_id = None
        self.hostname = platform.node()
        self.ws = None
        self.running = False
        self.usb_sensor = None
        
    def find_usb_sensor(self):
        """Find and connect to USB sensor device"""
        try:
            
            ports = serial.tools.list_ports.comports()
            
            for port in ports:
                try:
                 
                    ser = serial.Serial(port.device, 9600, timeout=1)
                    
                    
                    ser.write(b'ID\n')
                    time.sleep(0.1)
                    response = ser.readline().decode().strip()
                    
                    if 'VOLTAGE_SENSOR' in response or 'ARDUINO' in response:
                        print(f"Found USB sensor on {port.device}")
                        self.usb_sensor = ser
                        return True
                    else:
                        ser.close()
                        
                except Exception as e:
                    continue
                    
            print("No USB sensor found. Using simulated data.")
            return False
            
        except Exception as e:
            print(f"Error finding USB sensor: {e}")
            return False
    
    def read_usb_voltage(self):
        """Read voltage from USB sensor"""
        try:
            if self.usb_sensor and self.usb_sensor.is_open:
                self.usb_sensor.write(b'READ_VOLTAGE\n')
                time.sleep(0.1)
                response = self.usb_sensor.readline().decode().strip()
                
                if response:
                    
                    if response.startswith('VOLTAGE:'):
                        voltage = float(response.split(':')[1])
                        return voltage
                        
        except Exception as e:
            print(f"Error reading USB voltage: {e}")
            
      
        import random
        return 220 + random.uniform(-10, 10)
    
    def get_system_data(self):
        """Collect system monitoring data"""
        try:
            # Get CPU usage
            cpu_percent = psutil.cpu_percent(interval=1)
            
            # Get memory usage
            memory = psutil.virtual_memory()
            memory_percent = memory.percent
            
            # Get running processes
            processes = []
            for proc in psutil.process_iter(['pid', 'name', 'cpu_percent', 'memory_percent']):
                try:
                    proc_info = proc.info
                    if proc_info['cpu_percent'] > 0.1:  # Only include active processes
                        processes.append({
                            'name': proc_info['name'],
                            'cpu': proc_info['cpu_percent'] or 0,
                            'memory': proc_info['memory_percent'] or 0
                        })
                except (psutil.NoSuchProcess, psutil.AccessDenied):
                    continue
            
          
            processes = sorted(processes, key=lambda x: x['cpu'], reverse=True)[:10]
            
            # Read voltage from USB sensor
            voltage = self.read_usb_voltage()
            
            return {
                'cpu': cpu_percent,
                'memory': memory_percent,
                'voltage': voltage,
                'processes': processes,
                'timestamp': datetime.now().isoformat()
            }
            
        except Exception as e:
            print(f"Error collecting system data: {e}")
            return None
    
    def on_message(self, ws, message):
        """Handle messages from server"""
        try:
            data = json.loads(message)
            
            if data['type'] == 'registration_success':
                self.client_id = data['clientId']
                print(f"Successfully registered with server. Client ID: {self.client_id}")
                
            elif data['type'] == 'command':
                print(f"Received command: {data['command']}")
              
                
        except Exception as e:
            print(f"Error handling message: {e}")
    
    def on_error(self, ws, error):
        print(f"WebSocket error: {error}")
    
    def on_close(self, ws, close_status_code, close_msg):
        print("Connection to server closed")
        self.running = False
    
    def on_open(self, ws):
        print("Connected to monitoring server")
        
        # Register this client
        registration_data = {
            'type': 'client_register',
            'hostname': self.hostname,
            'platform': platform.system(),
            'architecture': platform.architecture()[0]
        }
        
        ws.send(json.dumps(registration_data))
        
        # Start data collection thread
        self.running = True
        data_thread = threading.Thread(target=self.data_collection_loop)
        data_thread.daemon = True
        data_thread.start()
    
    def data_collection_loop(self):
        """Continuously collect and send system data"""
        while self.running and self.ws:
            try:
                system_data = self.get_system_data()
                
                if system_data and self.client_id:
                    message = {
                        'type': 'system_data',
                        'clientId': self.client_id,
                        'data': system_data
                    }
                    
                    self.ws.send(json.dumps(message))
                
                time.sleep(2)  # Send data every 2 seconds
                
            except Exception as e:
                print(f"Error in data collection loop: {e}")
                time.sleep(5)
    
    def start(self):
        """Start the monitoring agent"""
        print(f"Starting monitoring agent for {self.hostname}")
        print(f"Connecting to server: {self.server_url}")
        
        # Try to find USB sensor
        self.find_usb_sensor()
        
        # Connect to WebSocket server
        websocket.enableTrace(True)
        self.ws = websocket.WebSocketApp(
            self.server_url,
            on_open=self.on_open,
            on_message=self.on_message,
            on_error=self.on_error,
            on_close=self.on_close
        )
        
       
        self.ws.run_forever()

if __name__ == "__main__":
    # You can customize the server URL here
    server_url = "ws://your ip:3001"  # Replace with your server IP
    
    agent = MonitoringAgent(server_url)
    
    try:
        agent.start()
    except KeyboardInterrupt:
        print("\nShutting down monitoring agent...")
    except Exception as e:
        print(f"Error starting agent: {e}")