# Client Monitoring Agent

This agent runs on client computers to collect system data and send it to the central monitoring server.

## Installation

### Windows
1. Make sure Python 3.7+ is installed
2. Run `install.bat` as administrator
3. Edit `monitor-agent.py` and change `YOUR_SERVER_IP` to your server's IP address
4. Run: `python monitor-agent.py`

### Linux/Mac
1. Make sure Python 3.7+ is installed
2. Run: `chmod +x install.sh && ./install.sh`
3. Edit `monitor-agent.py` and change `YOUR_SERVER_IP` to your server's IP address
4. Run: `python3 monitor-agent.py`

## USB Sensor Support

The agent automatically detects USB sensors that respond to:
- `ID` command (should return something containing "VOLTAGE_SENSOR" or "ARDUINO")
- `READ_VOLTAGE` command (should return "VOLTAGE:XXX.X" format)

If no USB sensor is found, the agent will use simulated voltage data.

## Features

- Real-time system monitoring (CPU, Memory, Processes)
- USB voltage sensor integration
- Automatic reconnection to server
- Cross-platform support (Windows, Linux, Mac)
- Configurable data collection intervals

## Configuration

Edit the `server_url` variable in `monitor-agent.py` to point to your monitoring server.