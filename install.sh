#!/bin/bash
echo "Installing Python dependencies for monitoring agent..."
pip3 install -r requirements.txt
echo ""
echo "Installation complete!"
echo ""
echo "To run the agent:"
echo "python3 monitor-agent.py"