# Genius Web App

A complete multi-file web application for learning management, featuring quiz systems, summary management, and video content organization.

## 📋 Project Overview

**Genius** is a comprehensive learning platform built with HTML, CSS, and JavaScript. It provides students with tools for quiz practice, note-taking, and video learning resources.

## 🏗️ File Structure

```
/nextapp
├── assets/
│   ├── styles.css          # Global CSS styles and themes
│   └── common.js           # Shared JavaScript utilities
├── index.html              # Main dashboard (🟣 Genius)
├── setting.html            # Settings page (login + theme)
├── kgazat.html             # Quiz section (كوزات)
├── summaries.html          # Notes management (ملخصات وملازم)
├── videos.html             # Video library (فيديوهات)
└── README.md               # This file
```

## 🌟 Features

### 🟣 Main Dashboard (index.html)
- Responsive navigation with brand identity
- Dashboard cards for quick access to all sections
- User statistics and overview
- Theme-aware design with smooth animations

### 🟢 Settings (setting.html)
- **Login System**: Simple two-field login (First Name + Second Name)
- **Theme Management**: Light/Dark theme toggle with preview
- **Additional Preferences**: Language selection, auto-save options
- Persistent storage using localStorage

### 🟢 Quiz System (kgazat.html)
- **صوت (Phonology & Phonetics)**: Audio-based learning quizzes
- **مهارة (Skills & Vocabulary)**: Language skill assessments
- Placeholder interface ready for database integration
- Interactive quiz previews with modal dialogs

### 🟢 Summary Management (summaries.html)
- Create, edit, and delete study summaries
- Search and filter functionality
- Category organization and tagging system
- Export/Import capabilities (JSON format)
- Auto-save feature (configurable)

### 🟢 Video Library (videos.html)
- Organized video categories and playlists
- Placeholder video cards with thumbnails
- Modal video player interface
- Progress tracking preparation

## 🎨 Design Features

- **Responsive Design**: Mobile-first approach with flexible grids
- **Theme System**: Complete light/dark theme support
- **Accessibility**: Proper ARIA labels, keyboard navigation
- **Modern UI**: Clean cards, smooth animations, professional styling
- **Arabic Support**: RTL text support for Arabic content

## 🔧 Technical Implementation

### Technologies Used
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: No external dependencies, modular ES6 classes

### Key JavaScript Classes
- `ThemeManager`: Handles light/dark theme switching
- `NavigationManager`: Manages active navigation states
- `UserManager`: Handles user login and profile data
- `StorageManager`: Abstracts localStorage operations
- `ModalManager`: Controls modal dialogs across the app
- `Utils`: Common utility functions and helpers

### Data Storage
- All data is stored in localStorage with the `genius.*` namespace
- JSON format for complex data structures
- Automatic data validation and error handling

## 🚀 Getting Started

1. **Open the Application**
   ```
   Open index.html in your web browser
   ```

2. **Configure Settings**
   - Visit the Settings page to set up your profile
   - Choose your preferred theme (Light/Dark)
   - Configure additional preferences

3. **Explore Features**
   - **كوزات**: Preview quiz interface (placeholders)
   - **ملخصات وملازم**: Create and manage study notes
   - **فيديوهات**: Browse video library structure

## 📱 Usage Instructions

### Creating Summaries
1. Navigate to "ملخصات وملازم"
2. Click "Add Summary"
3. Fill in title, category, content, and tags
4. Save to localStorage

### Theme Switching
1. Go to Settings page
2. Use the toggle switch or category buttons
3. Theme preference is automatically saved

### Navigation
- Use the top navigation bar to move between sections
- Breadcrumb navigation shows current location
- Keyboard shortcuts available (Ctrl+1, Ctrl+2, etc.)

## 🔮 Future Database Integration

The application is designed with placeholder content that can be easily connected to external databases:

### Quiz System (كوزات)
```javascript
// TODO: Connect to quiz API
// - Load questions from database
// - Save user progress and scores
// - Implement adaptive difficulty
```

### Video Platform (فيديوهات)
```javascript
// TODO: Video platform integration
// - Stream videos from CDN
// - Track viewing progress
// - Generate completion certificates
```

### User Authentication
```javascript
// TODO: Backend authentication
// - Connect to user management system
// - Implement proper security measures
// - Add role-based access control
```

## 🎯 Key Benefits

- **No External Dependencies**: Runs entirely in the browser
- **Offline Capable**: Works without internet connection
- **Progressive Enhancement**: Gracefully handles JavaScript disabled
- **Mobile Optimized**: Responsive design for all devices
- **Performance Focused**: Minimal resource usage, fast loading

## 🔧 Customization

### Adding New Themes
Edit `assets/styles.css` and add new CSS custom properties:
```css
.custom-theme {
    --primary-color: #your-color;
    --bg-primary: #your-bg;
    /* ... other properties */
}
```

### Adding New Pages
1. Create new HTML file following the existing structure
2. Add navigation link in the header
3. Include `assets/styles.css` and `assets/common.js`

### Modifying Storage
Use the `StorageManager` class for consistent data handling:
```javascript
StorageManager.set('myData', dataObject);
const data = StorageManager.get('myData', defaultValue);
```

## 🌐 Browser Support

- **Modern Browsers**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **Features Used**: CSS Grid, CSS Custom Properties, ES6 Classes
- **Fallbacks**: Graceful degradation for older browsers

## 📝 Notes

- **Arabic Content**: Properly marked with RTL direction
- **Placeholder Content**: All quiz and video content is placeholder-only
- **Local Storage**: Data persists across browser sessions
- **No Passwords**: Simplified authentication for educational use

## 🎓 Educational Purpose

This application demonstrates:
- Modern web development practices
- Responsive design principles
- JavaScript module patterns
- Accessible user interface design
- Progressive web app concepts

---

**Note**: This is a complete frontend application ready for database integration. All placeholder content is clearly marked and can be replaced with real data from your chosen backend platform.