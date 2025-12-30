function updateClock() {
  const now = new Date();
  let hrs = now.getHours();
  let min = now.getMinutes();
  let sec = now.getSeconds();

  hrs = hrs < 10 ? "0" + hrs : hrs;
  min = min < 10 ? "0" + min : min;
  sec = sec < 10 ? "0" + sec : sec;

  document.getElementById("hours").textContent = hrs;
  document.getElementById("minutes").textContent = min;
  document.getElementById("seconds").textContent = sec;

  const greeting = document.getElementById("greeting");
  if (now.getHours() < 12) {
    greeting.textContent = "Good Morning, Rithik!";
  } else if (now.getHours() < 18) {
    greeting.textContent = "Good Afternoon, Rithik!";
  } else {
    greeting.textContent = "Good Evening, Rithik!";
  }
}

updateClock();
setInterval(updateClock, 1000);

function setTheme(themeName) {
  document.body.className = themeName;
}

