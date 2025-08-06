let voices = [];
let currentUtterance = null;
let isSpeaking = false;

const voiceSelect = document.getElementById("voice-select");
const rateSlider = document.getElementById("rate");
const statusDisplay = document.getElementById("status");

function populateVoices() {
  voices = speechSynthesis.getVoices();
  voiceSelect.innerHTML = '<option disabled selected>Select Voice ▼</option>';
  voices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });
}
speechSynthesis.onvoiceschanged = populateVoices;

function updateStatus(status, activeBtnId = null) {
  statusDisplay.textContent = `Status: ${status}`;
  document.querySelectorAll("button").forEach(btn => btn.classList.remove("active"));
  if (activeBtnId) {
    document.getElementById(activeBtnId).classList.add("active");
  }
}

function speakText() {
  const text = document.getElementById("text-input").value.trim();
  const selectedVoice = voiceSelect.value;
  const rate = parseFloat(rateSlider.value);

  if (!text || !selectedVoice) {
    alert("Please enter text and select a voice.");
    return;
  }

  if (isSpeaking) {
    return;
  }

  speechSynthesis.cancel();

  currentUtterance = new SpeechSynthesisUtterance(text);
  currentUtterance.voice = voices.find(v => v.name === selectedVoice);
  currentUtterance.rate = rate;

  currentUtterance.onend = () => {
    updateStatus("Finished");
    isSpeaking = false;
    currentUtterance = null;
  };

  speechSynthesis.speak(currentUtterance);
  isSpeaking = true;
  updateStatus("Speaking", "speakBtn");
}

function stopText() {
  if (speechSynthesis.speaking || speechSynthesis.paused) {
    speechSynthesis.cancel();
    updateStatus("Stopped", "stopBtn");
    isSpeaking = false;
    currentUtterance = null;
  }
}
