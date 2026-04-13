# Personal Portfolio Website

A modern, professional, and fully responsive personal portfolio website for Yuvaraj - AIML Student | Web Developer.

## Features

- ✅ **Dark/Light Mode Toggle** - Persistent theme preference using localStorage
- ✅ **Animated Skill Progress Bars** - Animate when scrolled into viewport
- ✅ **GitHub Stats Integration** - Display contribution graph, top languages, and repo stats
- ✅ **Fully Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Smooth Animations** - Scroll reveal, fade-in, and hover effects
- ✅ **Sticky Navbar** - With active section highlighting
- ✅ **Mobile Hamburger Menu** - Responsive navigation
- ✅ **Contact Form** - Frontend form with validation
- ✅ **Accessibility** - Keyboard navigation and proper semantic HTML

## Tech Stack

- HTML5 (Semantic)
- CSS3 (Custom + Tailwind CSS)
- JavaScript (Vanilla ES6+)
- Tailwind CSS (via CDN)
- Bootstrap Icons

## Folder Structure

```
portfolio_one/
├── assets/
│   ├── images/          # Place your images here
│   └── icons/           # Place custom icons here
├── css/
│   └── style.css        # Custom CSS styles
├── js/
│   └── main.js          # Main JavaScript file
├── index.html           # Main HTML file
└── README.md           # This file
```

## Setup Instructions

1. **Clone or Download** this repository
2. **Open** `index.html` in your browser
3. **Customize** the content as needed (see Customization section below)

## Customization Guide

### 1. Update GitHub Username

In `js/main.js`, find this line and replace `'yourusername'` with your actual GitHub username:

```javascript
const githubUsername = 'yourusername'; // CHANGE THIS TO YOUR GITHUB USERNAME
```

### 2. Update Contact Information

In `index.html`, find the Contact section and update:
- Email address
- GitHub profile link
- LinkedIn profile link
- Leetcode profile link
- Skillrack profile link

### 3. Update Personal Information

- **Name**: Already set to "Yuvaraj" - change if needed
- **Title**: "AIML Student | Web Developer"
- **About Section**: Update the description in the About section
- **Education**: Update marks and college name if needed

### 4. Update Skills and Progress

In `index.html`, find the Skills section and:
- Adjust skill percentages in the `data-progress` attribute
- Add or remove skills as needed

### 5. Add Your Projects

In `index.html`, find the Projects section and:
- Replace placeholder project cards with your actual projects
- Update project images, descriptions, and links
- Add or remove project cards

### 6. Update Achievement Stats

In `index.html`, find the Achievements section and:
- Update Skillrack problems solved count
- Update Leetcode problems solved count
- Add profile links

### 7. Add Resume

1. Place your resume PDF in the `assets/` folder
2. Update the "Download Resume" button link in the Hero section:
   ```html
   <a href="assets/your-resume.pdf" download>
   ```

### 8. Add Project Images

1. Place project images in `assets/images/`
2. Update the project card image sources:
   ```html
   <img src="assets/images/project1.jpg" alt="Project 1">
   ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. **Optimize Images**: Compress images before adding them
2. **GitHub Stats**: The GitHub stats API may take a moment to load
3. **CDN**: Tailwind CSS and Bootstrap Icons are loaded via CDN for faster loading

## Accessibility Features

- Semantic HTML5 elements
- Proper heading hierarchy
- Alt text for images
- Keyboard navigation support
- Focus states for interactive elements
- High contrast colors

## Keyboard Shortcuts

- **Alt + T**: Toggle dark/light mode

## License

This project is open source and available for personal use.

## Credits

- **Tailwind CSS**: https://tailwindcss.com
- **Bootstrap Icons**: https://icons.getbootstrap.com
- **GitHub Stats API**: https://github.com/anuraghazra/github-readme-stats
- **GitHub Chart API**: https://github.com/sallar/github-contributions-chart

## Support

For issues or questions, please open an issue on GitHub or contact via email.

---

Built with ❤️ by Yuvaraj

