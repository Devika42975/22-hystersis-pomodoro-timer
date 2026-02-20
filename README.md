# Pomodoro Timer App

A clean, distraction-free Pomodoro timer built with pure HTML, CSS, and JavaScript. Perfect for productivity and time management.

## Features

- ⏱️ **25-minute Work Timer**: Standard Pomodoro work session
- ☕ **5-minute Short Break**: Quick rest between work sessions
- 🏖️ **15-minute Long Break**: Extended break after 4 work sessions
- ▶️ **Start/Pause/Reset Controls**: Full control over your timer
- 📊 **Visual Progress Indicator**: Circular progress ring showing time remaining
- 🔊 **Sound Alerts**: Audio notification when timer completes
- 📈 **Session Counter**: Tracks completed work sessions
- 💾 **LocalStorage Persistence**: Saves settings and session count
- 📱 **Mobile-Friendly**: Responsive design for all devices
- 🎨 **Minimal UI**: Clean, distraction-free interface

## Getting Started

1. Open `index.html` in your web browser
2. Select your timer mode (Work, Short Break, or Long Break)
3. Click "Start" to begin your Pomodoro session
4. Take breaks when the timer completes!

No installation or dependencies required - just open and use!

## How to Use

### Basic Usage

1. **Select Mode**: Choose between Work, Short Break, or Long Break
2. **Start Timer**: Click the "Start" button to begin
3. **Pause**: Click "Pause" if you need to stop temporarily
4. **Reset**: Click "Reset" to restart the current timer
5. **Complete**: When timer reaches zero, a sound will play and it will auto-switch modes

### Timer Modes

- **Work Session**: 25 minutes (default, customizable)
- **Short Break**: 5 minutes (default, customizable)
- **Long Break**: 15 minutes (default, customizable) - activates after every 4 work sessions

### Settings

Click the "⚙️ Settings" button to customize:
- Work duration (1-60 minutes)
- Short break duration (1-30 minutes)
- Long break duration (1-60 minutes)
- Sound notifications (on/off)

All settings are automatically saved to localStorage.

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations and responsive design
- **JavaScript (ES6+)**: Vanilla JavaScript with no dependencies
- **Web Audio API**: For sound notifications
- **LocalStorage API**: For persisting settings and session count
- **SVG**: For circular progress indicator

## Project Structure

```
pomodoro-timer/
├── index.html      # Main HTML structure
├── styles.css       # All styling and animations
├── script.js        # Timer logic and functionality
└── README.md        # This file
```

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Features Explained

### Visual Progress Indicator
- Circular SVG progress ring that fills as time passes
- Color changes based on mode (red for work, green for short break, blue for long break)
- Smooth animation updates every second

### Sound Alerts
- Uses Web Audio API to generate beep sounds
- Plays two beeps when timer completes
- Can be disabled in settings

### Session Counter
- Automatically increments after each completed work session
- Persists across browser sessions
- Resets when you clear browser data

### Auto Mode Switching
- After work session: switches to break (short or long based on session count)
- After break: switches back to work session
- Long break activates after every 4 work sessions

## Customization

### Changing Default Durations

Edit `script.js`:
```javascript
settings: {
    workDuration: 25,        // Change default work time
    shortBreakDuration: 5,   // Change default short break
    longBreakDuration: 15    // Change default long break
}
```

### Changing Colors

Edit CSS variables in `styles.css`:
```css
:root {
    --work-color: #ef4444;
    --short-break-color: #10b981;
    --long-break-color: #3b82f6;
}
```

## Tips for Productivity

1. **Follow the Pomodoro Technique**: 25 minutes focused work, then break
2. **Take Breaks Seriously**: Don't skip breaks - they're essential for productivity
3. **Track Your Sessions**: Use the session counter to see your progress
4. **Minimize Distractions**: Keep the timer visible but don't watch it constantly
5. **Adjust Settings**: Customize durations to fit your work style

## Future Enhancements

Potential features to add:
- Task list integration
- Statistics and analytics
- Custom sound options
- Dark mode toggle
- Notification API integration
- Export session data
- Multiple timer presets

## License

This project is open source and available for educational purposes.

## Credits

Built with pure HTML, CSS, and JavaScript - no frameworks or libraries required!
