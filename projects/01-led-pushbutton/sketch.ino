/*
  Project 01: Control an LED with a momentary push button
  Board: Arduino Uno R3
  Button: D2 to GND (internal pull-up enabled)
  LED: D8 -> 220 ohm resistor -> LED anode; LED cathode -> GND
*/

const byte BUTTON_PIN = 2;
const byte LED_PIN = 8;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, LOW);
}

void loop() {
  const bool buttonPressed = (digitalRead(BUTTON_PIN) == LOW);

  if (buttonPressed) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }
}
