# Ajit's Pomodoro Timer

A beautiful, minimalist web-based Pomodoro timer with a large digital clock face. Built with vanilla HTML, CSS, and JavaScript.

## Overview

Ajit's Pomodoro Timer is a simple yet elegant web application that helps you manage your time using the Pomodoro Technique. The timer features a large, easy-to-read digital display showing minutes and seconds, making it perfect for focused work sessions.

## Features

- **Large Digital Clock Display**: Prominent minutes and seconds display with a blinking colon separator
- **Customizable Duration**: Set timer duration from 1 to 60 minutes (default: 30 minutes)
- **Timer Controls**:
  - **Start Button** (Green): Begin or resume the countdown timer
  - **Pause Button** (Yellow): Pause the timer at any time
  - **Reset Button** (Red): Reset the timer to the selected duration
- **Visual Feedback**: Real-time updates as the timer counts down
- **Completion Sound**: Plays a Zen gong sound three times when the timer reaches zero
- **Elegant Design**: Black background with white text, featuring soft bevels and shadows for depth
- **Responsive Layout**: Works beautifully on desktop, tablet, and mobile devices

## How to Use

1. **Set Duration**: Enter your desired timer duration (1-60 minutes) in the input field
2. **Start Timer**: Click the green "Start" button to begin the countdown
3. **Pause Timer**: Click the yellow "Pause" button to temporarily stop the timer
4. **Resume Timer**: Click "Start" again to continue from where you paused
5. **Reset Timer**: Click the red "Reset" button to return to the original duration
6. **Timer Complete**: When the timer reaches 00:00, a Zen gong sound will play three times

## Project Structure

```
pomodoro/
├── index.html          # Main HTML structure
├── styles.css          # Styling and visual design
├── script.js           # Timer functionality and logic
├── deployment.md       # Deployment instructions for Vercel
└── README.md          # This file
```

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with flexbox, shadows, and animations
- **Vanilla JavaScript**: No dependencies, pure JavaScript implementation
- **Web Audio API**: For generating the Zen gong sound

## Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in a web browser
3. No build process or dependencies required - it works out of the box!

### Deployment

See `deployment.md` for detailed step-by-step instructions on deploying to Vercel.

## Browser Compatibility

Works in all modern browsers that support:
- CSS Flexbox
- ES6 JavaScript
- Web Audio API

## Design Philosophy

This timer was designed with simplicity and focus in mind:
- **Minimalist Interface**: Clean, uncluttered design that doesn't distract
- **Large Display**: Easy-to-read numbers so you can see the time from a distance
- **Smooth Animations**: Subtle transitions and a blinking colon for visual interest
- **Tactile Feel**: Soft bevels and shadows give buttons a physical, pressable appearance

## Future Enhancements

Potential improvements for future versions:
- Multiple preset timer durations
- Session tracking and statistics
- Customizable sound options
- Dark/light theme toggle
- Browser notifications

## License

This project is open source and available for personal and commercial use.

## Credits

Created as a Pomodoro timer web application with a focus on simplicity and elegance.

---

**Enjoy your focused work sessions!** 🍅

