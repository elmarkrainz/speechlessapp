// Text-to-Speech functionality with German female voice
let synth = window.speechSynthesis;
let voices = [];
let germanFemaleVoice = null;

// Load voices when available
function loadVoices() {
    voices = synth.getVoices();
    
    // Try to find a German female voice
    // Common German female voice names in different browsers
    germanFemaleVoice = voices.find(voice => 
        voice.lang.startsWith('de') && 
        (voice.name.toLowerCase().includes('female') || 
         voice.name.toLowerCase().includes('zira') ||
         voice.name.toLowerCase().includes('helena') ||
         voice.name.toLowerCase().includes('katja') ||
         voice.name.toLowerCase().includes('anna'))
    );
    
    // If no specific female voice found, try any German voice
    if (!germanFemaleVoice) {
        germanFemaleVoice = voices.find(voice => voice.lang.startsWith('de'));
    }
    
    // Fallback to default voice if no German voice found
    if (!germanFemaleVoice && voices.length > 0) {
        germanFemaleVoice = voices[0];
    }
    
    console.log('Selected voice:', germanFemaleVoice ? germanFemaleVoice.name : 'Default');
}

// Initialize voices
loadVoices();

// Some browsers load voices asynchronously
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
}

// Function to speak text
function speak(text) {
    // Cancel any ongoing speech
    synth.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set voice if available
    if (germanFemaleVoice) {
        utterance.voice = germanFemaleVoice;
        utterance.lang = 'de-DE';
    } else {
        utterance.lang = 'de-DE';
    }
    
    // Voice settings
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    // Event handlers
    utterance.onstart = () => {
        updateStatus('Spricht...');
    };
    
    utterance.onend = () => {
        updateStatus('');
    };
    
    utterance.onerror = (event) => {
        updateStatus('Fehler beim Sprechen');
        console.error('Speech error:', event);
    };
    
    synth.speak(utterance);
}

// Update status message
function updateStatus(message) {
    const statusEl = document.getElementById('status');
    statusEl.textContent = message;
}

// Button event listeners
document.getElementById('jaBtn').addEventListener('click', () => {
    speak('Ja');
});

document.getElementById('neinBtn').addEventListener('click', () => {
    speak('Nein');
});

// Custom text button
document.getElementById('speakBtn').addEventListener('click', () => {
    const customText = document.getElementById('customText').value.trim();
    if (customText) {
        speak(customText);
    } else {
        updateStatus('Bitte Text eingeben');
    }
});

// Clear button functionality
const customTextInput = document.getElementById('customText');
const clearBtn = document.getElementById('clearBtn');

clearBtn.addEventListener('click', () => {
    customTextInput.value = '';
    customTextInput.focus();
    updateClearButton();
});

// Show/hide clear button based on input content
function updateClearButton() {
    if (customTextInput.value.trim().length > 0) {
        clearBtn.classList.add('visible');
    } else {
        clearBtn.classList.remove('visible');
    }
}

customTextInput.addEventListener('input', updateClearButton);

// Enter key support for text input
customTextInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('speakBtn').click();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Don't trigger shortcuts when typing in the text field
    if (e.target.id === 'customText') {
        return;
    }
    
    if (e.key === 'j' || e.key === 'J') {
        document.getElementById('jaBtn').click();
    } else if (e.key === 'n' || e.key === 'N') {
        document.getElementById('neinBtn').click();
    }
});

