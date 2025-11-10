# Merugu Venkatasai - Portfolio Terminal

A modern, interactive portfolio website designed to look and function like a real command-line terminal. Built with pure HTML, CSS, and JavaScript.

## 🚀 Features

- **True Terminal Experience**: Type commands directly like in a real terminal
- **No Hyperlinks**: Clean, compiler-like output with plain text only
- **Interactive Command Input**: Type commands like `skills`, `about`, `projects` to get information
- **Command History**: Use arrow keys to navigate through previous commands
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Clock**: Footer displays current date and time
- **Smooth Animations**: Hover effects and interactive ID card
- **Professional Content**: Comprehensive portfolio sections

## 📁 File Structure

```
compiler theme/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎯 Available Commands

- **help** - Show available commands
- **about** - Learn about Merugu Venkatasai
- **projects** - View portfolio projects
- **skills** - Technical skills and expertise
- **experience** - Work experience and achievements
- **contact** - Contact information
- **education** - Educational background
- **certifications** - Professional certifications
- **leadership** - Leadership and community involvement
- **clear** - Clear terminal output
- **sudo** - Easter egg command 😄

## 🛠️ How to Use

1. **Open the Website**: Open `index.html` in any modern web browser
2. **Type Commands**: Click on the terminal area and type commands like `help`, `about`, `skills`
3. **Press Enter**: Hit Enter to execute the command and see the output
4. **Navigate History**: Use Up/Down arrow keys to cycle through previous commands
5. **Interactive Elements**: Hover over the ID card for 3D effects
6. **Responsive**: Resize browser window to see mobile-friendly layout

## ⌨️ Terminal Controls

- **Enter**: Execute command
- **Backspace**: Delete characters
- **Arrow Up**: Previous command in history
- **Arrow Down**: Next command in history
- **Tab**: Focus on terminal (if needed)

## 🎨 Design Features

- **Dark Terminal Theme**: Authentic black background with green text
- **Monospace Font**: Classic terminal appearance
- **Interactive ID Card**: 3D hover effects and animations
- **Custom Scrollbar**: Green-themed scrollbar matching the terminal
- **Responsive Layout**: Adapts to different screen sizes
- **Smooth Transitions**: Hover effects and animations

## 🌐 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 📱 Mobile Experience

- Responsive design that works on all devices
- Touch-friendly interface
- Optimized for small screens
- Maintains terminal aesthetics

## 🔧 Customization

### Adding New Commands

To add new commands, edit the `portfolioData` object in `script.js`:

```javascript
const portfolioData = {
    // ... existing commands ...
    newcommand: {
        title: "New Command Title",
        content: `
            Your content here...
            Use plain text format
        `
    }
};
```

### Styling Changes

- Modify `styles.css` to change colors, fonts, and layout
- Update the green terminal theme by changing `#00ff00` values
- Adjust responsive breakpoints in media queries

## 🚀 Future Enhancements

- Command auto-completion
- File system simulation
- More interactive commands
- Terminal themes selection
- Command aliases support
- Export terminal session

## 📞 Support

For questions or suggestions:
- Check the `help` command in the terminal
- Review the code structure in the files
- Ensure JavaScript is enabled in your browser

## 🎯 Key Benefits

1. **Unique Experience**: Stands out from traditional portfolio websites
2. **Developer-Friendly**: Appeals to technical audiences
3. **Interactive**: Engages visitors with command-based navigation
4. **Professional**: Clean, modern design with terminal aesthetics
5. **Accessible**: Works on all devices and browsers
6. **Customizable**: Easy to modify and extend

---

**Built with ❤️ using HTML, CSS, and JavaScript**
