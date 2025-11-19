// Socket.io functionality for urgent alerts
const socket = io();

socket.on('urgent_alert', (data) => {
  const banner = document.getElementById('urgent-banner');
  if (banner) {
    banner.innerText = `🚨 Urgent: ${data.message} @ ${data.location}`;
    banner.classList.remove('hidden');
    // Auto-hide after 10 seconds
    setTimeout(() => {
      banner.classList.add('hidden');
    }, 10000);
  }
});