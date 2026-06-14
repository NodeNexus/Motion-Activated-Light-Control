/*
 * Motion activated light
 * Turns a light on for movement and keeps it on for a while after the last one.
 * An optional light sensor keeps it off in daylight.
 */
const byte PIR_PIN = 7, LIGHT_PIN = 8, LDR_PIN = A0;

const unsigned long HOLD_MS = 30000;    // light stays on this long after the last movement
const unsigned long WARMUP_MS = 30000;  // PIR sensors give false alarms while they settle
const bool USE_LDR = false;             // true once an LDR divider is connected to A0
const int DARK_BELOW = 400;             // 0-1023, print the reading in your room to choose this

bool lightOn = false;
unsigned long lastMotion = 0;

void setLight(bool on) {
  if (on == lightOn) return;
  lightOn = on;
  digitalWrite(LIGHT_PIN, on ? HIGH : LOW);
  Serial.println(on ? F("Movement: light on") : F("Quiet: light off"));
}

void setup() {
  Serial.begin(9600);
  pinMode(PIR_PIN, INPUT);
  pinMode(LIGHT_PIN, OUTPUT);
  Serial.println(F("Warming up for 30 seconds."));
  delay(WARMUP_MS);
  Serial.println(F("Ready."));
}

void loop() {
  if (digitalRead(PIR_PIN) == HIGH) {
    lastMotion = millis();
    // Check daylight only while the light is off, or it would react to its own glow.
    if (!lightOn && (!USE_LDR || analogRead(LDR_PIN) < DARK_BELOW)) setLight(true);
  } else if (lightOn && millis() - lastMotion >= HOLD_MS) {
    setLight(false);
  }
  delay(50);
}
