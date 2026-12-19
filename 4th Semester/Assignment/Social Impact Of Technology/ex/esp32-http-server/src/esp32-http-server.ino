#include <WiFi.h>
#include <WebServer.h>
#include <time.h>
#include <Preferences.h>

#define SOUND_SPEED 0.034
#define FLOW_RATE_LPM 15.0
#define MAX_TANK_VOLUME_L 2000.0
#define PUMP_POWER_KW 1.5
#define ELECTRICITY_RATE 8.0
#define TANK_DEPTH_CM 400.0      // Total depth of the tank
#define TANK_FULL_MARGIN_CM 20.0 // Safety margin at the top

const char *ssid = "Wokwi-GUEST";
const char *password = "";

const int trigPin = 4;
const int echoPin = 14;
const int alarmPin = 5;
const int relayPin = 18;

WebServer server(80);
Preferences preferences;

long duration;
float distanceCm;
int waterPercent = 0;
bool pumpState = false;
bool alarmState = false;

unsigned long pumpStartTime = 0;
unsigned long totalPumpTimeMs = 0;
int pumpCycles = 0;
String lastTimeTurnedOn = "No data yet";

unsigned int lifetimePumpCycles = 0;
unsigned long lifetimePumpSecs = 0;
float lifetimeWaterPumped = 0.0;
float previousWaterLevel = 0.0; // Track previous level for consumption rate
unsigned long lastConsumptionCalcTime = 0;
float consumptionRateLPH = 0.0; // Liters per hour

unsigned long previousMillis = 0;
const long interval = 1000;

// ==========================================
// FRONTEND: HTML + CSS + JS (Chart.js + AI Insights)
// ==========================================
const char *htmlDashboard = R"=====(
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Smart Water Grid Panel</title>
  <style>
    :root { --primary: #0284c7; --bg: #f8fafc; --card: #ffffff; --text: #334155; }
    body { font-family: 'Segoe UI', system-ui, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 20px; display: flex; justify-content: center; }
    .container { max-width: 1000px; width: 100%; }
    .header { text-align: center; margin-bottom: 20px; }
    .header h1 { color: var(--primary); margin: 0; font-size: 2.5rem; }
    .grid { display: grid; grid-template-columns: 1fr 2fr; gap: 20px; margin-bottom: 20px; }
    .card { background: var(--card); padding: 20px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
    
    /* Animated Water Tank CSS */
    .tank-container { width: 120px; height: 200px; border: 4px solid #cbd5e1; border-radius: 8px 8px 15px 15px; position: relative; margin: 0 auto; overflow: hidden; background: #f1f5f9; }
    .water-fill { position: absolute; bottom: 0; width: 100%; background: linear-gradient(to bottom, #38bdf8, #0284c7); transition: height 1s cubic-bezier(0.4, 0, 0.2, 1); height: 0%; }
    .water-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 1.5rem; font-weight: bold; color: #fff; text-shadow: 1px 1px 4px rgba(0,0,0,0.5); z-index: 10; }
    
    .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .stat-box { background: #f1f5f9; padding: 12px; border-radius: 8px; border-left: 4px solid var(--primary); }
    .stat-label { font-size: 0.75rem; color: #64748b; text-transform: uppercase; font-weight: bold; margin-bottom: 5px; }
    .stat-value { font-size: 1.25rem; color: #0f172a; font-weight: bold; margin: 0; }
    
    .zoom-controls { display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
    .zoom-btn { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f1f5f9; border-radius: 6px; cursor: pointer; font-size: 0.85rem; font-weight: 500; color: #334155; transition: all 0.2s; }
    .zoom-btn:hover { background: #e2e8f0; border-color: var(--primary); }
    .zoom-btn.active { background: var(--primary); color: white; border-color: var(--primary); }
    
    .consumption-box { background: linear-gradient(135deg, #fbbf24, #f59e0b); color: white; padding: 15px; border-radius: 8px; margin-top: 12px; }
    .consumption-label { font-size: 0.85rem; opacity: 0.9; margin-bottom: 5px; }
    .consumption-value { font-size: 1.8rem; font-weight: bold; }
    
    .badge { padding: 8px 15px; border-radius: 20px; font-weight: bold; display: inline-block; margin-top: 15px; font-size: 1rem; }
    .badge.on { background: #dcfce7; color: #16a34a; border: 1px solid #16a34a; }
    .badge.off { background: #f1f5f9; color: #64748b; border: 1px solid #94a3b8; }
    .badge.alarm { background: #fee2e2; color: #dc2626; border: 1px solid #dc2626; animation: pulse 1s infinite; }
    
    .ai-box { background: #e0f2fe; border: 1px solid #7dd3fc; padding: 15px; border-radius: 8px; font-family: monospace; font-size: 0.95rem; color: #0369a1; line-height: 1.5; }
    
    .chart-fallback { width: 100%; height: 200px; background: #f1f5f9; border: 2px dashed #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #64748b; font-weight: bold; }
    
    .data-error { background: #fee2e2; border: 1px solid #fca5a5; color: #dc2626; padding: 10px; border-radius: 8px; margin: 10px 0; }
    
    @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>💧 Central Water Operations</h1>
      <p>Live Telemetry, Analytics & Edge AI Insights</p>
    </div>
    
    <div class="grid">
      <!-- Live Tank Visual -->
      <div class="card" style="text-align: center;">
        <h2 style="margin-top:0; font-size: 1.25rem;">Live Capacity</h2>
        <div class="tank-container">
          <div class="water-text" id="waterText">0%</div>
          <div class="water-fill" id="waterFill"></div>
        </div>
        <div id="pumpBadge" class="badge off">Pump: OFF</div>
        <div id="alarmBadge" class="badge alarm" style="display: none; margin-top: 10px;">⚠️ ALARM</div>
      </div>
      
      <!-- Analytics -->
      <div class="card">
        <h2 style="margin-top:0; font-size: 1.25rem; color: #0f766e;">Operational Analytics</h2>
        <div class="stats-grid">
          <div class="stat-box"><div class="stat-label">Current Volume</div><p class="stat-value" id="volVal">0 L</p></div>
          <div class="stat-box"><div class="stat-label">Session Pump Time</div><p class="stat-value" id="runTimeVal">0m 0s</p></div>
          <div class="stat-box" style="border-left-color: #0d9488;"><div class="stat-label">Lifetime Water</div><p class="stat-value" id="lifeVolVal">0 L</p></div>
          <div class="stat-box" style="border-left-color: #0d9488;"><div class="stat-label">Lifetime Cost</div><p class="stat-value" id="costVal">₹ 0</p></div>
          <div class="stat-box" style="grid-column: span 2;"><div class="stat-label">Last Pump Activation Time</div><p class="stat-value" id="lastOnVal">Waiting...</p></div>
        </div>
        
        <!-- Consumption Tracking -->
        <div class="consumption-box">
          <div class="consumption-label">💧 Real-Time Consumption Rate</div>
          <div class="consumption-value" id="consumptionRate">0.0 L/hr</div>
          <div style="font-size: 0.9rem; margin-top: 8px; opacity: 0.9;">Session total: <span id="sessionConsumption">0 L</span></div>
        </div>
      </div>
    </div>

    <!-- Bottom Row: Charts and AI -->
    <div class="grid" style="grid-template-columns: 2fr 1fr;">
      <div class="card">
        <h2 style="margin-top:0; font-size: 1.25rem;">📊 Real-Time Telemetry & Consumption Analysis</h2>
        
        <!-- Zoom Controls -->
        <div class="zoom-controls">
          <button class="zoom-btn active" onclick="setChartZoom(this, '5m')">5 min</button>
          <button class="zoom-btn" onclick="setChartZoom(this, '30m')">30 min</button>
          <button class="zoom-btn" onclick="setChartZoom(this, '1h')">1 hour</button>
          <button class="zoom-btn" onclick="setChartZoom(this, '6h')">6 hours</button>
          <button class="zoom-btn" onclick="setChartZoom(this, '24h')">24 hours</button>
        </div>
        
        <div id="chartContainer">
          <canvas id="waterChart" height="100"></canvas>
        </div>
        <div id="chartFallback" class="chart-fallback" style="display:none;">📊 Live chart loading... (Check console if not appearing)</div>
      </div>
      
      <div class="card">
        <h2 style="margin-top:0; font-size: 1.25rem;">🤖 Edge AI Insights</h2>
        <div class="ai-box" id="aiInsights">
          Initializing local analytics engine...
        </div>
      </div>
    </div>
  </div>

  <script>
    // ========== CHART DATA MANAGEMENT ==========
    let chartDataHistory = [];  // Full history with timestamps
    let waterChart = null;
    let chartLoaded = false;
    let currentZoom = '5m';
    
    // Store data point with timestamp
    function recordDataPoint(percent, timestamp) {
      chartDataHistory.push({ percent, timestamp, date: new Date(timestamp) });
      // Keep only last 24 hours of data
      const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
      chartDataHistory = chartDataHistory.filter(p => p.timestamp > oneDayAgo);
    }
    
    // Get filtered data based on zoom level
    function getFilteredChartData(zoomLevel) {
      const now = Date.now();
      let timeRangeMs = 5 * 60 * 1000;  // default 5 minutes
      let aggregationInterval = 0;
      
      switch(zoomLevel) {
        case '30m': timeRangeMs = 30 * 60 * 1000; aggregationInterval = 0; break;
        case '1h': timeRangeMs = 60 * 60 * 1000; aggregationInterval = 0; break;
        case '6h': timeRangeMs = 6 * 60 * 60 * 1000; aggregationInterval = 1 * 60 * 1000; break;
        case '24h': timeRangeMs = 24 * 60 * 60 * 1000; aggregationInterval = 5 * 60 * 1000; break;
        default: timeRangeMs = 5 * 60 * 1000;
      }
      
      const filtered = chartDataHistory.filter(p => p.timestamp > now - timeRangeMs);
      
      if (aggregationInterval === 0) return filtered;
      
      // Aggregate data into buckets for larger time ranges
      const aggregated = [];
      for (let i = 0; i < filtered.length; i += Math.max(1, Math.floor(filtered.length / 60))) {
        aggregated.push(filtered[i]);
      }
      return aggregated.length > 0 ? aggregated : filtered;
    }
    
    function setChartZoom(buttonElement, zoomLevel) {
      currentZoom = zoomLevel;
      // Update button styling
      document.querySelectorAll('.zoom-btn').forEach(btn => btn.classList.remove('active'));
      buttonElement.classList.add('active');
      // Update chart immediately
      updateChartDisplay();
      console.log('Zoom changed to: ' + zoomLevel);
    }
    
    function updateChartDisplay() {
      if (!chartLoaded || !waterChart) return;
      
      const filteredData = getFilteredChartData(currentZoom);
      waterChart.data.labels = filteredData.map(p => 
        p.date.getHours() + ':' + String(p.date.getMinutes()).padStart(2, '0') + ':' + String(p.date.getSeconds()).padStart(2, '0')
      );
      waterChart.data.datasets[0].data = filteredData.map(p => p.percent);
      waterChart.update();
    }
    
    // Dynamically load Chart.js with fallback
    function loadChart() {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
      script.onload = () => {
        console.log('Chart.js loaded successfully');
        chartLoaded = true;
        initChart();
      };
      script.onerror = () => {
        console.warn('Chart.js CDN unavailable, using fallback');
        document.getElementById('chartContainer').style.display = 'none';
        document.getElementById('chartFallback').style.display = 'flex';
      };
      document.head.appendChild(script);
    }
    
    function initChart() {
      const ctx = document.getElementById('waterChart').getContext('2d');
      waterChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: [],
          datasets: [{
            label: 'Water Level (%)',
            data: [],
            borderColor: '#0284c7',
            backgroundColor: 'rgba(2, 132, 199, 0.2)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 3,
            pointHoverRadius: 5
          }]
        },
        options: {
          responsive: true,
          animation: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            y: { min: 0, max: 100, ticks: { callback: v => v + '%' } },
            x: { ticks: { maxRotation: 45, minRotation: 0 } }
          },
          plugins: {
            tooltip: {
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              padding: 10,
              titleFont: { size: 12 },
              bodyFont: { size: 11 },
              callbacks: {
                label: function(context) { return 'Water Level: ' + context.parsed.y + '%'; }
              }
            }
          }
        }
      });
    }
    
    loadChart();

    // AI Insight Generator (Simulating LLM Analysis based on JSON constraints)
    function generateInsight(data) {
      let text = "";
      if (data.alarm && data.percent <= 10) {
        text = "<span style='color:#dc2626'><strong>[CRITICAL]</strong> Tank capacity severely depleted (" + data.percent + "%). Flow restricted. Forcing relay activation to restore optimal levels.</span>";
      } else if (data.alarm && data.percent >= 100) {
        text = "<span style='color:#dc2626'><strong>[WARNING]</strong> Overflow thresholds exceeded! Actuator shutdown engaged to prevent environmental waste.</span>";
      } else if (data.pump) {
        text = "<strong>[ACTION]</strong> Auto-refill sequence in progress. Current flow integration: " + data.vol + "L. Lifetime wear on relay: " + data.lifeCycles + " cycles.";
      } else {
        text = "<strong>[OPTIMAL]</strong> System stabilized at " + data.percent + "%. Historical power expenditure estimated at ₹" + data.cost + ". No anomalies detected.";
      }
      document.getElementById('aiInsights').innerHTML = text;
    }

    // Fetch data from ESP32 every 1 second
    let sessionStartVolume = null;  // Track session consumption
    setInterval(() => {
      fetch('/data')
        .then(response => {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.json();
        })
        .then(data => {
          // Update Tank
          document.getElementById('waterFill').style.height = data.percent + '%';
          document.getElementById('waterText').innerText = data.percent + '%';
          
          // Track chart history
          recordDataPoint(data.percent, Date.now());
          
          // Update Badges
          const pBadge = document.getElementById('pumpBadge');
          if(data.pump) { pBadge.className = 'badge on'; pBadge.innerText = '▶ PUMP ON'; } 
          else { pBadge.className = 'badge off'; pBadge.innerText = '⏸ PUMP OFF'; }
          
          const aBadge = document.getElementById('alarmBadge');
          aBadge.style.display = data.alarm ? 'inline-block' : 'none';

          // Update Stats
          const currentVolume = parseFloat(data.vol);
          document.getElementById('volVal').innerText = data.vol + ' L';
          document.getElementById('runTimeVal').innerText = data.runM + 'm ' + data.runS + 's';
          document.getElementById('lifeVolVal').innerText = data.lifeVol + ' L';
          document.getElementById('costVal').innerText = '₹ ' + data.cost;
          document.getElementById('lastOnVal').innerText = data.lastOn;
          
          // Calculate consumption rate and session consumption
          if (sessionStartVolume === null) {
            sessionStartVolume = currentVolume;
          }
          const sessionConsumption = Math.max(0, sessionStartVolume - currentVolume);
          document.getElementById('sessionConsumption').innerText = sessionConsumption.toFixed(1) + ' L';
          
          // Calculate consumption rate (L/hour) based on volume change
          const consumptionAmount = (data.vol - parseFloat(data.lifeVol));
          const consumptionRate = consumptionAmount > 0 ? (consumptionAmount / Math.max(1, data.runM / 60)) : 0;
          document.getElementById('consumptionRate').innerText = consumptionRate.toFixed(2) + ' L/hr';
          
          // Update Chart (only if Chart.js loaded)
          if(chartLoaded && waterChart) {
            updateChartDisplay();
          }

          // Update AI Insights
          generateInsight(data);
        })
        .catch(err => {
          console.error('Fetch error:', err);
        });
    }, 1000);
  </script>
</body>
</html>
)=====";

// ==========================================
// SERVER ROUTES
// ==========================================
void handleRoot()
{
  server.send(200, "text/html", htmlDashboard);
}

void handleData()
{
  unsigned long currentSessionMs = 0;
  if (pumpState)
    currentSessionMs = millis() - pumpStartTime;

  unsigned long totalSec = (totalPumpTimeMs + currentSessionMs) / 1000;
  int runMins = totalSec / 60;
  int runSecs = totalSec % 60;

  float estimatedConsumption = (totalSec / 60.0) * FLOW_RATE_LPM;
  float currentVolume = (waterPercent / 100.0) * MAX_TANK_VOLUME_L;
  float allTimeWater = lifetimeWaterPumped + estimatedConsumption;

  unsigned long allTimeSecs = lifetimePumpSecs + totalSec;
  float allTimeEnergyKWh = PUMP_POWER_KW * (allTimeSecs / 3600.0);
  float allTimeCost = allTimeEnergyKWh * ELECTRICITY_RATE;

  String json = "{";
  json += "\"percent\":" + String(waterPercent) + ",";
  json += "\"pump\":" + String(pumpState ? "true" : "false") + ",";
  json += "\"alarm\":" + String(alarmState ? "true" : "false") + ",";
  json += "\"vol\":\"" + String(currentVolume, 0) + "\",";
  json += "\"runM\":" + String(runMins) + ",";
  json += "\"runS\":" + String(runSecs) + ",";
  json += "\"lifeVol\":\"" + String(allTimeWater, 1) + "\",";
  json += "\"cost\":\"" + String(allTimeCost, 2) + "\",";
  json += "\"lifeCycles\":" + String(lifetimePumpCycles) + ",";
  json += "\"lastOn\":\"" + lastTimeTurnedOn + "\"";
  json += "}";

  Serial.print("[DATA] % =");
  Serial.print(waterPercent);
  Serial.print("% | Pump=");
  Serial.print(pumpState);
  Serial.print(" | Vol=");
  Serial.print(currentVolume, 0);
  Serial.println("L");
  server.send(200, "application/json", json);
}

void setup()
{
  Serial.begin(115200);
  delay(500);
  Serial.println("\n\n===== SMART WATER SYSTEM BOOTING =====");

  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(alarmPin, OUTPUT);
  pinMode(relayPin, OUTPUT);
  digitalWrite(relayPin, LOW);
  digitalWrite(alarmPin, LOW);

  preferences.begin("water-stats", false);
  lifetimePumpCycles = preferences.getUInt("cycles", 0);
  lifetimePumpSecs = preferences.getULong("runSecs", 0);
  lifetimeWaterPumped = preferences.getFloat("waterL", 0.0);

  // Initialize if not set
  if (lifetimePumpCycles == 0)
    preferences.putUInt("cycles", 0);
  if (lifetimePumpSecs == 0)
    preferences.putULong("runSecs", 0);
  if (lifetimeWaterPumped == 0.0)
    preferences.putFloat("waterL", 0.0);

  Serial.println("\n[PREFERENCES LOADED]");
  Serial.print("  Lifetime Cycles: ");
  Serial.println(lifetimePumpCycles);
  Serial.print("  Lifetime Run Secs: ");
  Serial.println(lifetimePumpSecs);
  Serial.print("  Lifetime Water (L): ");
  Serial.println(lifetimeWaterPumped, 2);

  Serial.print("\nConnecting to WiFi");
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED)
  {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi Connected!");

  configTime(19800, 0, "pool.ntp.org", "time.nist.gov");

  Serial.print("\n[WEBSERVER STARTED]\n");
  Serial.print("Access Pro Dashboard at IP: ");
  Serial.println(WiFi.localIP());

  server.on("/", handleRoot);
  server.on("/data", handleData);
  server.begin();

  Serial.println("\nSystem ready. Waiting for sensor data...\n");
}

void loop()
{
  server.handleClient();
  unsigned long currentMillis = millis();

  if (currentMillis - previousMillis >= interval)
  {
    previousMillis = currentMillis;

    digitalWrite(trigPin, LOW);
    delayMicroseconds(2);
    digitalWrite(trigPin, HIGH);
    delayMicroseconds(10);
    digitalWrite(trigPin, LOW);

    duration = pulseIn(echoPin, HIGH);
    distanceCm = duration * SOUND_SPEED / 2;

    // Calculate percentage based on the 400cm depth
    float tempPercent = ((TANK_DEPTH_CM - distanceCm) / (TANK_DEPTH_CM - TANK_FULL_MARGIN_CM)) * 100.0;
    waterPercent = constrain((int)tempPercent, 0, 100);

    Serial.print("[SENSOR] Distance=");
    Serial.print(distanceCm, 1);
    Serial.print("cm -> Water=");
    Serial.print(waterPercent);
    Serial.println("%");

    // --- PUMP & RELAY LOGIC ---
    if (waterPercent < 20 && !pumpState)
    {
      pumpState = true;
      digitalWrite(relayPin, HIGH);
      pumpStartTime = millis();
      pumpCycles++;

      lifetimePumpCycles++;
      preferences.putUInt("cycles", lifetimePumpCycles);

      struct tm timeinfo;
      if (getLocalTime(&timeinfo))
      {
        char timeStringBuff[50];
        strftime(timeStringBuff, sizeof(timeStringBuff), "%I:%M:%S %p", &timeinfo);
        lastTimeTurnedOn = String(timeStringBuff);
      }
    }
    else if (waterPercent > 95 && pumpState)
    {
      pumpState = false;
      digitalWrite(relayPin, LOW);

      unsigned long sessionMs = (millis() - pumpStartTime);
      totalPumpTimeMs += sessionMs;

      unsigned long sessionSecs = sessionMs / 1000;
      lifetimePumpSecs += sessionSecs;
      lifetimeWaterPumped += (sessionSecs / 60.0) * FLOW_RATE_LPM;

      preferences.putULong("runSecs", lifetimePumpSecs);
      preferences.putFloat("waterL", lifetimeWaterPumped);
    }

    // --- ALARM LOGIC ---
    if (waterPercent <= 10 || waterPercent >= 100)
    {
      alarmState = true;
      digitalWrite(alarmPin, HIGH);
    }
    else
    {
      alarmState = false;
      digitalWrite(alarmPin, LOW);
    }
  }
}