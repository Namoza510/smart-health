const BACKEND_URL = "https://your-backend-url.onrender.com"; // Replace with your Render URL

// Screen navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// Fetch AI advice
async function fetchAIAdvice(profile) {
    try {
        const response = await fetch(`${BACKEND_URL}/get_ai_advice`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(profile)
        });
        const data = await response.json();
        document.getElementById("aiContent").innerText = data.advice;
    } catch (err) {
        document.getElementById("aiContent").innerText = "Unable to fetch advice.";
    }
}

// Save profile
async function saveProfile(profile) {
    try {
        await fetch(`${BACKEND_URL}/save_profile`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(profile)
        });
        alert("Profile saved globally!");
        updateEmergencyInfo(profile);
    } catch (err) {
        alert("Error saving profile: " + err);
    }
}

// Handle form submission
document.getElementById('profileForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const profile = {
        name: document.getElementById('name').value,
        age: document.getElementById('age').value,
        conditions: document.getElementById('conditions').value,
        allergies: document.getElementById('allergies').value,
        contact: document.getElementById('contact').value
    };
    saveProfile(profile);
});

// Update emergency info
function updateEmergencyInfo(profile) {
    document.getElementById('criticalInfo').innerText = 
        `Name: ${profile.name}\nAllergies: ${profile.allergies}\nEmergency Contact: ${profile.contact}`;
    document.getElementById('fullInfo').innerText = 
        `Name: ${profile.name}\nAge: ${profile.age}\nMedical Conditions: ${profile.conditions}\nAllergies: ${profile.allergies}\nEmergency Contact: ${profile.contact}`;
    fetchAIAdvice(profile);
}

// Load latest profile
async function loadLatestProfile() {
    try {
        const response = await fetch(`${BACKEND_URL}/latest_profile`);
        const profile = await response.json();
        if (profile.name) {
            document.getElementById('name').value = profile.name || "";
            document.getElementById('age').value = profile.age || "";
            document.getElementById('conditions').value = profile.conditions || "";
            document.getElementById('allergies').value = profile.allergies || "";
            document.getElementById('contact').value = profile.contact || "";
            updateEmergencyInfo(profile);
        }
    } catch (err) {
        console.error("Error loading profile:", err);
    }
}

window.onload = loadLatestProfile;
