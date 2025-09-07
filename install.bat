@echo off
echo Installing Python dependencies for monitoring agent...
pip install -r requirements.txt
echo.
echo Installation complete!
echo.
echo To run the agent:
echo python monitor-agent.py
pause