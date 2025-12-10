// This is a JavaScript file - it's like the brain that makes everything work!

// First, let's find all the important parts of our webpage and remember where they are
// It's like giving names to all the pieces so we can talk to them later

// Find the digital clock face (the big black rectangle with numbers)
const digitalClockFace = document.getElementById('digitalClockFace');

// Find the minutes display (where we show the minutes)
const minutesDisplay = document.getElementById('minutesDisplay');

// Find the seconds display (where we show the seconds)
const secondsDisplay = document.getElementById('secondsDisplay');

// Find the input box where you type the number of minutes
const durationInput = document.getElementById('duration');

// Find the START button
const startBtn = document.getElementById('startBtn');

// Find the PAUSE button
const pauseBtn = document.getElementById('pauseBtn');

// Find the RESET button
const resetBtn = document.getElementById('resetBtn');

// Find the display where we show the time (like "25:30")
const timerDisplay = document.getElementById('timerDisplay');

// Now let's create some boxes to remember important information
// It's like having a notebook to write things down

// This remembers if the timer is running (counting down)
let timerInterval = null;  // We'll put the timer here when it's running

// This remembers how many seconds are left (we start with 30 minutes = 1800 seconds)
let remainingSeconds = 30 * 60;  // 30 minutes times 60 seconds = 1800 seconds

// This remembers if the timer is currently running
let isRunning = false;  // false means "no, it's not running right now"

// This remembers if the timer is paused (stopped but not reset)
let isPaused = false;  // false means "no, it's not paused right now"

// This function updates the digital clock display with minutes and seconds
// It's like updating a digital watch or clock
function updateDigitalClock(seconds) {
    // Figure out how many whole minutes are left
    const mins = Math.floor(seconds / 60);
    
    // Figure out how many seconds are left over (the remainder after dividing by 60)
    const secs = seconds % 60;
    
    // Update the minutes display
    // padStart(2, '0') means "if it's only 1 digit, add a 0 in front"
    // So 5 becomes "05", and 30 stays "30"
    minutesDisplay.textContent = mins.toString().padStart(2, '0');
    
    // Update the seconds display
    // Same thing - make sure it's always 2 digits
    secondsDisplay.textContent = secs.toString().padStart(2, '0');
}

// When someone types a number in the duration box, do this:
durationInput.addEventListener('input', function() {
    // Get the number they typed (or use 30 if they didn't type anything)
    const minutes = parseInt(this.value) || 30;
    
    // Make sure it's not too small (at least 1 minute)
    if (minutes < 1) this.value = 1;
    
    // Make sure it's not too big (at most 60 minutes)
    if (minutes > 60) this.value = 60;
    
    // Make sure it's between 1 and 60
    const validMinutes = Math.min(60, Math.max(1, minutes));
    
    // If the timer is NOT running, update how many seconds are left and the digital clock
    // (If it IS running, we don't want to change it - that would be confusing!)
    if (!isRunning) {
        remainingSeconds = validMinutes * 60;  // Convert minutes to seconds
        updateDigitalClock(remainingSeconds);  // Update the digital clock display
        updateTimerDisplay();  // Show the new time
    }
});

// This function takes seconds (like 1530) and makes it look nice (like "25:30")
// It's like formatting a number to look like time
function formatTime(seconds) {
    // Figure out how many whole minutes (divide by 60 and throw away the decimal part)
    const mins = Math.floor(seconds / 60);
    
    // Figure out how many seconds are left over (the remainder after dividing by 60)
    const secs = seconds % 60;
    
    // Make it look nice: "25:30" instead of "25:5" (we want "05" not "5")
    // padStart(2, '0') means "if it's only 1 digit, add a 0 in front"
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// This function updates the display to show how much time is left
function updateTimerDisplay() {
    // Take the seconds, format them nicely, and show them on the screen
    timerDisplay.textContent = formatTime(remainingSeconds);
}

// This function is no longer needed - we use updateDigitalClock instead
// The digital clock updates directly from seconds, so we don't need this conversion

// This function makes a gong sound (like a bell or a meditation gong)
// It creates the sound using math - pretty cool!
function playGongSound() {
    // Create a "sound maker" (called an AudioContext)
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // The sound will last for 2 seconds
    const duration = 2;
    
    // Get how many "samples" (tiny pieces of sound) we need per second
    const sampleRate = audioContext.sampleRate;
    
    // Figure out how many total samples we need (samples per second × seconds)
    const numSamples = duration * sampleRate;
    
    // Create an empty "sound container" (called a buffer)
    const buffer = audioContext.createBuffer(1, numSamples, sampleRate);
    
    // Get the "data" part where we'll put our sound
    const data = buffer.getChannelData(0);
    
    // These are the "notes" (frequencies) that make a gong sound
    // It's like playing 4 notes at the same time to make a rich sound
    const frequencies = [220, 330, 440, 554.37];  // Different pitches
    const amplitudes = [1.0, 0.5, 0.3, 0.2];      // How loud each note is
    
    // For each tiny piece of sound, figure out what it should sound like
    for (let i = 0; i < numSamples; i++) {
        let sample = 0;  // Start with silence
        const t = i / sampleRate;  // How many seconds into the sound we are
        
        // Make the sound get quieter over time (like a real gong)
        // This is called an "envelope" - it shapes how the sound fades away
        const envelope = Math.exp(-t * 1.5);
        
        // Add each note (frequency) to the sound
        for (let j = 0; j < frequencies.length; j++) {
            // Math.sin creates a wave (like a sound wave!)
            // 2 * Math.PI * frequency * time creates the right pitch
            sample += Math.sin(2 * Math.PI * frequencies[j] * t) * amplitudes[j];
        }
        
        // Add some extra "harmonics" (higher notes) to make it sound richer
        sample += 0.1 * Math.sin(2 * Math.PI * frequencies[0] * 2 * t);
        sample += 0.05 * Math.sin(2 * Math.PI * frequencies[0] * 3 * t);
        
        // Make it quieter (multiply by 0.3) and apply the envelope (fade out)
        data[i] = sample * envelope * 0.3;
    }
    
    // Now actually play the sound!
    const source = audioContext.createBufferSource();
    source.buffer = buffer;  // Use the sound we just created
    source.connect(audioContext.destination);  // Connect it to the speakers
    source.start();  // Play it!
}

// This function plays the gong sound THREE times, with 2 seconds between each one
// It's like "ding... ding... ding..."
function playGongThreeTimes() {
    // Play the first gong right away
    playGongSound();
    
    // Wait 2 seconds, then play the second gong
    setTimeout(() => {
        playGongSound();
        
        // Wait 2 more seconds, then play the third gong
        setTimeout(() => {
            playGongSound();
        }, 2000);  // 2000 milliseconds = 2 seconds
    }, 2000);  // 2000 milliseconds = 2 seconds
}

// When someone clicks the START button, do this:
startBtn.addEventListener('click', function() {
    // Check if the timer was paused (stopped but not reset)
    if (isPaused) {
        // If it was paused, just start it again from where it stopped
        isPaused = false;   // It's not paused anymore
        isRunning = true;   // It's running now
    } else {
        // If it wasn't paused, start a brand new timer
        // Get the number of minutes from the input box (or use 30 if empty)
        const minutes = parseInt(durationInput.value) || 30;
        
        // Convert minutes to seconds and remember it
        remainingSeconds = minutes * 60;
        
        // Mark that the timer is running
        isRunning = true;
        isPaused = false;  // It's definitely not paused
    }
    
    // Now start counting down!
    // setInterval means "do this every 1000 milliseconds (1 second)"
    timerInterval = setInterval(function() {
        // Every second, do these things:
        
        // Subtract 1 second (count down)
        remainingSeconds--;
        
        // Update the display to show the new time
        updateTimerDisplay();
        
        // Update the digital clock display
        updateDigitalClock(remainingSeconds);
        
        // Check if we've reached zero (time's up!)
        if (remainingSeconds <= 0) {
            // Stop the timer (clear the interval)
            clearInterval(timerInterval);
            
            // Mark that it's not running and not paused
            isRunning = false;
            isPaused = false;
            
            // Make sure we're exactly at 0 (not negative)
            remainingSeconds = 0;
            
            // Update the display one last time
            updateTimerDisplay();
            
            // Update the digital clock to show 00:00
            updateDigitalClock(0);
            
            // Play the gong sound three times!
            playGongThreeTimes();
        }
    }, 1000);  // Do this every 1000 milliseconds (1 second)
    
    // Update the display right away (don't wait 1 second)
    updateTimerDisplay();
});

// When someone clicks the PAUSE button, do this:
pauseBtn.addEventListener('click', function() {
    // Only pause if the timer is actually running
    if (isRunning) {
        // Stop the timer (clear the interval)
        clearInterval(timerInterval);
        
        // Mark that it's not running anymore
        isRunning = false;
        
        // Mark that it's paused (so we can resume it later)
        isPaused = true;
    }
});

// When someone clicks the RESET button, do this:
resetBtn.addEventListener('click', function() {
    // Stop the timer if it's running
    clearInterval(timerInterval);
    
    // Get the number of minutes from the input box (or use 30 if empty)
    const minutes = parseInt(durationInput.value) || 30;
    
    // Reset the time back to the full amount
    remainingSeconds = minutes * 60;
    
    // Mark that it's not running and not paused
    isRunning = false;
    isPaused = false;
    
    // Update the display
    updateTimerDisplay();
    
    // Update the digital clock to show the reset time
    updateDigitalClock(remainingSeconds);
});

// This function initializes everything when the page loads
function initializeApp() {
    // Make sure all the elements exist before we try to use them
    if (!digitalClockFace || !minutesDisplay || !secondsDisplay || !durationInput || !timerDisplay) {
        // If they don't exist yet, wait a tiny bit and try again
        setTimeout(initializeApp, 50);
        return;
    }
    
    // Get the initial value from the input box (should be 30 by default)
    // Make sure we read it as a number, not text
    // The input has value="30" in the HTML, so this should be 30
    let initialMinutes = parseInt(durationInput.value, 10);  // Use base 10 explicitly
    
    // If for some reason the value is not a number or is 0, use 30 as default
    if (isNaN(initialMinutes) || initialMinutes <= 0) {
        initialMinutes = 30;
        durationInput.value = 30;  // Also set it in the input box
    }
    
    // Make sure it's not more than 60
    if (initialMinutes > 60) {
        initialMinutes = 60;
        durationInput.value = 60;
    }
    
    // Update the remaining seconds to match
    remainingSeconds = initialMinutes * 60;
    
    // Update the digital clock display to show the initial time
    updateDigitalClock(remainingSeconds);
    
    // Show the time on the display
    updateTimerDisplay();
}

// When the webpage first loads, do these things to set everything up:
// We use DOMContentLoaded to make sure the HTML is fully loaded first

// Wait for the page to finish loading before we do anything
if (document.readyState === 'loading') {
    // If the document is still loading, wait for it
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // If the document is already loaded, run it right away
    initializeApp();
}
