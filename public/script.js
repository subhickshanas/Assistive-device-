function speak(message) {
  const speech = new SpeechSynthesisUtterance(message);
  window.speechSynthesis.speak(speech);
}

async function checkStatus() {
  const response = await fetch("/status");
  const data = await response.json();
  const alertBox = document.getElementById("alert");

  if (data.obstacle) {
    alertBox.innerText = "Obstacle Ahead!";
    alertBox.style.backgroundColor = "red";
    speak("Obstacle ahead. Please stop.");
  } else {
    alertBox.innerText = "Path is clear";
    alertBox.style.backgroundColor = "green";
  }
}

setInterval(checkStatus, 2000);
