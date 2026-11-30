const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
window.API_BASE_URL = isLocalhost
  ? `http://${window.location.hostname}:5001`
  : 'https://studyconnect-backend-wyh2.onrender.com';