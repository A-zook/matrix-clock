# Premium Matrix Clock

A futuristic 3D digital clock with Matrix-inspired aesthetics and premium interactive features.

## Features

### Visual Effects
- **3D Seven-segment display** with perspective transforms
- **Matrix rain background** with animated falling characters
- **4 Premium themes**: Matrix (green), Cyber (blue), Neon (pink), Hologram (purple)
- **Scan lines overlay** for authentic CRT monitor feel
- **Mouse-responsive 3D rotation** that follows cursor movement
- **Smooth transitions** with cubic-bezier easing

### Interactive Controls
- **Theme selector** with live preview
- **Sound effects** for time changes and interactions
- **Fullscreen mode** for immersive experience
- **Keyboard shortcuts**: F (fullscreen), T (theme), S (sound)

### Display Information
- **Real-time clock** with hours, minutes, and seconds
- **Date display** with full weekday and date
- **Timezone information** automatically detected

## Files

### Core Files
- `index.html` - Original basic version
- `index-premium.html` - Enhanced premium version
- `css/style.css` - Original styles
- `css/premium-style.css` - Premium styles with themes
- `js/script.js` - Original RxJS implementation
- `js/premium-script.js` - Enhanced JavaScript with features

### Dependencies
- `js/Rx.min.js` - RxJS library for reactive programming
- `js/rxcss.min.js` - RxCSS for reactive CSS animations
- `js/hammer.min.js` - Touch gesture library

## Usage

1. Open `index-premium.html` for the full experience
2. Use control buttons in top-right corner:
   - 🎨 Theme selector
   - 🔊 Sound toggle
   - ⛶ Fullscreen mode
3. Keyboard shortcuts:
   - `F` - Toggle fullscreen
   - `T` - Cycle themes
   - `S` - Toggle sound
4. Move mouse to interact with 3D rotation

## Browser Support

- Modern browsers with CSS3 transforms support
- Web Audio API for sound effects
- Canvas API for matrix background
- Fullscreen API for immersive mode

## Customization

### Adding New Themes
Edit `premium-style.css` and add new theme variables:
```css
[data-theme="custom"] {
  --primary-color: #your-color;
  --secondary-color: #your-secondary;
  --bg-color: #your-background;
}
```

### Modifying Digit Patterns
Edit `digitPatterns` object in `premium-script.js` to change seven-segment display mapping.

## Performance

- Optimized animations with `requestAnimationFrame`
- Automatic animation pausing when tab is hidden
- Efficient canvas rendering for background effects
- Minimal DOM manipulation for smooth performance