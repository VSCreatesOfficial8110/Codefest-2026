const tracks = [
  "Track 1: AI & Campus Automation",
  "Track 2: FinTech & Digital Payments",
  "Track 3: Smart Sustainability"
];
const trackList = document.getElementById("track-list");
tracks.forEach(track => {
  const li = document.createElement("li");
  li.textContent = track;
  trackList.appendChild(li);
});