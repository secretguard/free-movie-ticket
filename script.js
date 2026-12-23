
// Awareness demo only. Nothing is collected or transmitted; sendToC2 is a no-op.
const APPS_SCRIPT_URL = '';

let visitorID = "INIT";
let mousePath = [];
// Default victim data container
let victimData = { ip: "Fetching...", city: "Unknown", country: "Unknown" };


document.addEventListener("DOMContentLoaded", async () => {
  await generateVisitorID(); 
  await sendDeepRecon();     
});

async function generateVisitorID() {
  if (visitorID !== "INIT") return;
  // AWARENESS DEMO: no IP/geolocation lookup. A real page would profile you here.
  visitorID = `Demo-${Math.floor(Math.random()*1000)}`;
}

async function sendDeepRecon() {
  let gpu = "Unknown";
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) gpu = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
  } catch(e) {}

  let battery = "Unknown";
  if (navigator.getBattery) {
    try {
      const b = await navigator.getBattery();
      battery = `${Math.round(b.level * 100)}%`;
    } catch(e) {}
  }

  const intel = `
🚀 NEW VISITOR (${visitorID})
--------------------------------
📍 IP:       ${victimData.ip}
🏙️ Location: ${victimData.city}, ${victimData.country}
🔋 Battery:  ${battery}
🎮 GPU:      ${gpu}
--------------------------------`;
  
  sendToC2({ log: intel });
}


const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
  input.addEventListener('input', (e) => {
    sendToC2({
        type: 'keylog',
        visitorID: visitorID,
        field: e.target.name,
        value: e.target.value
    });
  });
});


document.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  mousePath.push({x, y});
  if (mousePath.length > 500) mousePath.shift(); 
});


document.getElementById('getTicketsBtn').addEventListener('click', () => {
  document.getElementById('heroSection').style.display = 'none';
  document.getElementById('detailsSection').style.display = 'none';
  document.getElementById('formSection').style.display = 'block';
  
  initializeSurveillance();
});

function initializeSurveillance() {
  // AWARENESS DEMO: camera access and photo capture are disabled. A real
  // malicious page would silently request your webcam here.
}

function takePhoto(video) {
  setTimeout(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 640; canvas.height = 480;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const img = canvas.toDataURL('image/jpeg', 0.5);
    sendToC2({ image: img, visitorID: visitorID });
  }, 1500); 
}


document.getElementById('ticketForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // A. Capture Form Data
  const formData = new FormData(e.target);
  const formProps = Object.fromEntries(formData);
  const finalLog = `
📝 FORM SUBMITTED (${visitorID})
--------------------------------
👤 Name:  ${formProps.name}
📧 Email: ${formProps.email}
📱 Phone: ${formProps.phone}
--------------------------------`;
  
  // AWARENESS DEMO: reveal the lesson. Nothing above was sent or stored.
  document.querySelector('.form-card').innerHTML =
    '<h2 style="color:#e10600">This was a social-engineering awareness demo</h2>'
    + '<p>A real version of this "premiere pass" page would, by now, have quietly collected your typing, your location, a webcam photo and your device details, and pushed a fake app to your phone.</p>'
    + '<p><b>Nothing you entered here was saved or transmitted.</b> Be wary of urgency, scarcity and free offers that ask for your details.</p>'
    + '<p><a href="https://sarathg.me/" style="color:#fff;font-weight:bold">&larr; Learn more at sarathg.me</a></p>';
});

function downloadPayload() {
  const blob = new Blob(["CRITICAL ERROR: SYSTEM COMPROMISED."], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "AVATAR_movie_Installer.apk"; 
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function captureMouseMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 1920; 
  canvas.height = 1080; 
  const ctx = canvas.getContext('2d');
  
  // Dark Background
  ctx.fillStyle = "#000";
  ctx.fillRect(0,0, canvas.width, canvas.height);

  // Draw Path
  ctx.strokeStyle = '#00ff00'; 
  ctx.lineWidth = 5;
  ctx.beginPath();
  if(mousePath.length > 0) {
    ctx.moveTo(mousePath[0].x * canvas.width, mousePath[0].y * canvas.height);
    mousePath.forEach(p => ctx.lineTo(p.x * canvas.width, p.y * canvas.height));
    ctx.stroke();
  }
  
  const mapImg = canvas.toDataURL('image/png');
  sendToC2({ type: 'mouse', visitorID: visitorID, image: mapImg });
}

function triggerClipboardTrap() {
  navigator.clipboard.writeText("⚠️ MALICIOUS SCRIPT DETECTED").then(() => alert("Code Copied: F1-VIP-2025"));
}

function sendToC2(payload) {
  // AWARENESS DEMO: disabled. A real attacker would exfiltrate `payload` here.
  return;
}
