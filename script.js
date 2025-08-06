
    function applyCrop() {
  const canvas = document.getElementById('cropCanvas');
  const astrologerPhoto = document.getElementById('astrologer-photo');
  const imageData = canvas.toDataURL('image/jpeg');
  
  // Set the image source
  astrologerPhoto.src = imageData;
  
  // Store the image data in local storage
  localStorage.setItem('profilePhoto', imageData);
  
  // Hide cropping interface
  document.getElementById('cropContainer').style.display = 'none';
  
  // Show success message
  showToast('Profile photo updated successfully!');
}
function loadSavedProfilePhoto() {
  const savedPhoto = localStorage.getItem('profilePhoto');
  if (savedPhoto) {
    document.getElementById('astrologer-photo').src = savedPhoto;
  }
}
window.addEventListener('DOMContentLoaded', () => {
  createFloatingSymbols();
  loadSavedProfilePhoto(); // Add this line
});
function downloadPhoto() {
  const photoUrl = localStorage.getItem('profilePhoto') || 
                  document.getElementById('astrologer-photo').src;
  const a = document.createElement('a');
  a.href = photoUrl;
  a.download = 'sri-ji-jyotish-profile.jpg';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
document.getElementById('astrologer-photo').addEventListener('click', function() {
  const photoUrl = localStorage.getItem('profilePhoto') || this.src;
  // ... rest of the existing code ...
});



    // Initialize AOS animations
    AOS.init({
      duration: 800,
      once: true
    });

// Initialize map with max zoom
const map = L.map('mapid').setView([27.7121, 85.3467], 18); // Zoomed in tight

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,  // Allow max zoom in
  attribution: 'Map data © <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
}).addTo(map);

// Custom Hindu temple icon
const templeIcon = L.divIcon({
  html: '<i class="fas fa-temple-hindu" style="color: #6a3093; font-size: 2rem;"></i>',
  className: 'custom-icon',
  iconSize: [30, 30],
  iconAnchor: [15, 30]
});

// Marker with enhanced popup
const marker = L.marker([27.712232, 85.346808], { icon: templeIcon }).addTo(map);
marker.bindPopup(`
  <div style="min-width: 180px;">
    <h4 style="margin: 0;">Sri Ji Jyotish Sewa</h4>
    <p style="margin: 0; font-size: 0.9rem;">Vedic Astrology & Palm Reading Center</p>
    <p style="margin: 0; font-size: 0.8rem;">Near Pashupati Road<br>Kathmandu, Nepal</p>
    <p style="margin: 0; font-size: 0.8rem; color: #555;">Tap to open for directions</p>
  </div>
`).openPopup();

// Optional: respond to click event like Google-style preview
marker.on('click', () => {
  // You can also add custom behavior here like showing a sidebar or linking to Google Maps
  console.log("Marker clicked! You can expand this into a directions overlay.");
});


    // Theme toggle
    function toggleTheme() {
      const html = document.documentElement;
      if (html.getAttribute('data-theme') === 'dark') {
        html.setAttribute('data-theme', 'light');
      } else {
        html.setAttribute('data-theme', 'dark');
      }
    }

    // Simulated save button
    function savePage() {
      showToast('Your changes are saved locally');
    }

    // Open About Sri Ji page on button click
    document.getElementById('aboutSriJiBtn').addEventListener('click', () => {
      window.open('about-sriji.html', '_blank');
    });

    // Create floating astrology symbols
    function createFloatingSymbols() {
      const symbols = ['☉', '☽', '♀', '♂', '♃', '♄', '♅', '♆', '♇', '⚝', '☊', '☋', '⚹', '⚶'];
      const container = document.getElementById('floatingSymbols');
      
      for (let i = 0; i < 20; i++) {
        const symbol = document.createElement('div');
        symbol.className = 'symbol';
        symbol.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        symbol.style.left = Math.random() * 100 + '%';
        symbol.style.top = Math.random() * 100 + '%';
        symbol.style.animationDuration = (10 + Math.random() * 20) + 's';
        symbol.style.animationDelay = Math.random() * 5 + 's';
        symbol.style.fontSize = (1 + Math.random() * 2) + 'rem';
        container.appendChild(symbol);
      }
    }

    // Toast notification function
    function showToast(message) {
      const toast = document.createElement('div');
      toast.textContent = message;
      toast.style.position = 'fixed';
      toast.style.bottom = '20px';
      toast.style.left = '50%';
      toast.style.transform = 'translateX(-50%)';
      toast.style.backgroundColor = '#4CAF50';
      toast.style.color = 'white';
      toast.style.padding = '12px 24px';
      toast.style.borderRadius = '50px';
      toast.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
      toast.style.zIndex = '1000';
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.transition = 'opacity 0.5s';
        toast.style.opacity = '0';
        setTimeout(() => {
          document.body.removeChild(toast);
        }, 500);
      }, 3000);
    }

    // Profile photo handling
    document.getElementById('photoInput').addEventListener('change', function (e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (evt) {
          const img = new Image();
          img.onload = function() {
            // Show cropping interface
            document.getElementById('cropContainer').style.display = 'block';
            const canvas = document.getElementById('cropCanvas');
            const ctx = canvas.getContext('2d');
            
            // Set canvas dimensions
            const maxSize = Math.min(window.innerWidth * 0.8, 500);
            canvas.width = maxSize;
            canvas.height = maxSize * (img.height / img.width);
            
            // Draw image on canvas
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          };
          img.src = evt.target.result;
        };
        reader.readAsDataURL(file);
      }
    });

  function applyCrop() {
  const canvas = document.getElementById('cropCanvas');
  const astrologerPhoto = document.getElementById('astrologer-photo');
  const imageData = canvas.toDataURL('image/jpeg');
  
  // Set the image source
  astrologerPhoto.src = imageData;
  
  // Store the image data in local storage
  localStorage.setItem('profilePhoto', imageData);
  
  // Hide cropping interface
  document.getElementById('cropContainer').style.display = 'none';
  
  // Show success message
  showToast('Profile photo updated successfully!');
}
function loadSavedProfilePhoto() {
  const savedPhoto = localStorage.getItem('profilePhoto');
  if (savedPhoto) {
    document.getElementById('astrologer-photo').src = savedPhoto;
  }
}
window.addEventListener('DOMContentLoaded', () => {
  createFloatingSymbols();
  loadSavedProfilePhoto(); // Add this line
});

    // Cancel cropping
    function cancelCrop() {
      document.getElementById('cropContainer').style.display = 'none';
    }

 function downloadPhoto() {
  const photoUrl = localStorage.getItem('profilePhoto') || 
                  document.getElementById('astrologer-photo').src;
  const a = document.createElement('a');
  a.href = photoUrl;
  a.download = 'sri-ji-jyotish-profile.jpg';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

    // Make profile photo clickable to view larger
  document.getElementById('astrologer-photo').addEventListener('click', function() {
  const photoUrl = localStorage.getItem('profilePhoto') || this.src;
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(0,0,0,0.9)';
  overlay.style.zIndex = '2000';
  overlay.style.display = 'flex';
  overlay.style.justifyContent = 'center';
  overlay.style.alignItems = 'center';
  overlay.style.cursor = 'zoom-out';
  
  const img = document.createElement('img');
  img.src = photoUrl;
  img.style.maxWidth = '90%';
  img.style.maxHeight = '90%';
  img.style.borderRadius = '8px';
  img.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
  
  overlay.appendChild(img);
  document.body.appendChild(overlay);
  
  overlay.addEventListener('click', function() {
    document.body.removeChild(overlay);
  });
});

    // Load on DOM ready
    window.addEventListener('DOMContentLoaded', () => {
      createFloatingSymbols();
    });
  