# Doctor's Path Academy - Medical Quiz Website

## Overview
This is a comprehensive online quiz platform for medical students featuring four question banks covering Hematology, Parasitology, and Immunology topics.

## Features
- **Four Quiz Options**: Formative 1, Formative First Week, Formative Pre-Exam, Formative Third Week
- **Two Test Modes**:
  - **Practice Mode**: Get instant feedback on answers (correct/incorrect shown immediately)
  - **Test Mode**: Test your knowledge without hints, results shown at the end
- **Modern Design**: Dark theme with gradient effects and smooth animations
- **Background Image Support**: Personalize with your own background image
- **Responsive**: Works on desktop and mobile devices
- **Keyboard Navigation**: Use arrow keys and number keys (1-4) to navigate

## Files Included
- `index.html` - Main HTML structure
- `styles.css` - Modern styling with animations
- `questions.js` - Question database with all four quiz banks
- `quiz.js` - Quiz logic and functionality
- `logo.svg` - Doctor's Path Academy logo

## How to Upload to NetLife

### Method 1: Direct Upload
1. Log in to your NetLife hosting account
2. Navigate to the File Manager
3. Upload all files to your public_html or www directory:
   - index.html
   - styles.css
   - questions.js
   - quiz.js
   - logo.svg
4. Your image file (see below for adding background image)
5. Set index.html as your default document

### Method 2: FTP Upload
1. Connect to your NetLife server via FTP
2. Upload all files to the root directory
3. Ensure file permissions are set correctly (644 for files, 755 for directories)

## Adding a Background Image

### Option A: Upload and Rename
1. Upload your background image to the same directory
2. Rename it to one of these:
   - `background.jpg`
   - `background.png`
   - `bg.jpg`
   - `bg.png`

The website will automatically detect and display the background image.

### Option B: Use Any Image Name
1. Edit `index.html`
2. Find the line that says: `<!-- For NetLife upload, users will add their image and update this path -->`
3. Replace the background image path with your image filename:
```html
<img id="background-image" src="YOUR-IMAGE-NAME.jpg" alt="Background">
```

### Recommended Image Specifications
- **Format**: JPG or PNG
- **Resolution**: 1920x1080 or higher
- **Size**: Under 2MB for fast loading
- **Theme**: Medical, educational, or abstract dark images work best

## Keyboard Shortcuts
- **← Arrow Left**: Previous question
- **→ Arrow Right**: Next question
- **1, 2, 3, 4**: Select answer options
- **Enter**: (When in test mode) Finish quiz

## Question Banks
1. **Formative 1**: 75 questions (Hematology & Parasitology)
2. **Formative First Week**: 75 questions (Hematology & Immunology)
3. **Formative Pre-Exam**: 47 questions (Comprehensive Review)
4. **Formative Third Week**: 70 questions (Advanced Topics)

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Changing Colors
Edit `styles.css` and modify the CSS variables at the top:
```css
:root {
    --primary-color: #00d4ff;  /* Change this to your preferred color */
    --secondary-color: #0099cc;
    /* ... other variables */
}
```

### Adding More Quizzes
Add new question sets to `questions.js` following this format:
```javascript
quizName: {
    title: "Quiz Title",
    description: "Description",
    questions: [
        {
            question: "Your question here?",
            options: ["Option A", "Option B", "Option C", "Option D"],
            correct: 0  // 0-based index of correct answer
        }
    ]
}
```

## Support
For issues or questions, please contact the developer.

## License
This quiz application is created for educational purposes for Doctor's Path Academy.
