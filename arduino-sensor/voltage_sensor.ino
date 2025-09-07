#include <Arduino.h>

/*
  USB Voltage Sensor for Centralized Monitoring

  IMPORTANT: This file should be opened and uploaded using the Arduino IDE,
  not this web development environment.

  Hardware Setup:
  - Connect voltage divider to A0 (max 5V input)
  - For AC voltage monitoring, use appropriate sensor module
  - Ensure proper isolation for safety

  Installation:
  1. Open this file in Arduino IDE
  2. Connect your Arduino via USB
  3. Select the correct board and port
  4. Upload this sketch to your Arduino
  5. The monitoring agent will automatically detect it
*/

const int VOLTAGE_PIN = A0;
const float VOLTAGE_REF = 5.0;  // Arduino reference voltage
const float VOLTAGE_DIVIDER_RATIO = 11.0;  // Adjust based on your voltage divider

void setup() {
  Serial.begin(9600);
  pinMode(VOLTAGE_PIN, INPUT);
  

  Serial.println("VOLTAGE_SENSOR_READY");
}

void loop() {
  
  if (Serial.available() > 0) {
    String command = Serial.readStringUntil('\n');
    command.trim();
    
    if (command == "ID") {
      Serial.println("VOLTAGE_SENSOR_V1.0");
    }
    else if (command == "READ_VOLTAGE") {
      float voltage = readVoltage();
      Serial.print("VOLTAGE:");
      Serial.println(voltage, 2);
    }
  }
  
  delay(100);
}

float readVoltage() {
  int analogValue = analogRead(VOLTAGE_PIN);
  float voltage = (analogValue / 1024.0) * VOLTAGE_REF * VOLTAGE_DIVIDER_RATIO;
  
 
  return voltage;
};