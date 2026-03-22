const cities = [
  { name: "New York, USA", timeZone: "America/New_York" },
  { name: "London, UK", timeZone: "Europe/London" },
  { name: "Paris, France", timeZone: "Europe/Paris" },
  { name: "Berlin, Germany", timeZone: "Europe/Berlin" },
  { name: "Moscow, Russia", timeZone: "Europe/Moscow" },
  { name: "Tokyo, Japan", timeZone: "Asia/Tokyo" },
  { name: "Beijing, China", timeZone: "Asia/Shanghai" },
  { name: "Delhi, India", timeZone: "Asia/Kolkata" },
  { name: "Sydney, Australia", timeZone: "Australia/Sydney" },
  { name: "São Paulo, Brazil", timeZone: "America/Sao_Paulo" },
  { name: "Cairo, Egypt", timeZone: "Africa/Cairo" },
  { name: "Toronto, Canada", timeZone: "America/Toronto" },
  { name: "Dubai, UAE", timeZone: "Asia/Dubai" },
  { name: "Seoul, South Korea", timeZone: "Asia/Seoul" },
  { name: "Johannesburg, South Africa", timeZone: "Africa/Johannesburg" }
];

let alarmTime = null;
let alarmTriggered = false;

function updateTime() {
  const container = document.getElementById("clocks-container");
  container.innerHTML = "";

  const now = new Date();

  cities.forEach(city => {
    const cityTime = new Date().toLocaleTimeString("en-US", {
      timeZone: city.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });

    const clock = document.createElement("div");
    clock.className = "clock";

    const cityName = document.createElement("div");
    cityName.className = "city";
    cityName.textContent = city.name;

    const timeDiv = document.createElement("div");
    timeDiv.className = "time";
    timeDiv.textContent = cityTime;

    clock.appendChild(cityName);
    clock.appendChild(timeDiv);
    container.appendChild(clock);
  });

  // Alarm check
  const currentTime = now.toTimeString().substring(0, 5); // "HH:MM"
  if (alarmTime === currentTime && !alarmTriggered) {
    triggerAlarm();
  }
}

function setAlarm() {
  const input = document.getElementById("alarmTime").value;
  if (input) {
    alarmTime = input;
    document.getElementById("alarmStatus").textContent = `Alarm set for ${alarmTime}`;
    alarmTriggered = false;
  } else {
    document.getElementById("alarmStatus").textContent = "Please enter a valid time.";
  }
}

function triggerAlarm() {
  const sound = document.getElementById("alarmSound");
  sound.play();
  alert("⏰ Alarm! Time is up!");
  alarmTriggered = true;
}

// Initialize
updateTime();
setInterval(updateTime, 1000);
