# VitiCare

A world-class educational platform celebrating human diversity and raising awareness about vitiligo.

## 🌟 Features

- **Beautiful, Accessible Design** - Modern UI with dark/light mode support
- **Responsive Layout** - Works perfectly on all devices
- **Interactive Elements** - Flip cards, animations, and smooth transitions
- **Newsletter System** - Email subscription with PHP backend
- **Contact Form** - Secure form submission
- **Story Sharing** - Community stories from around the world
- **Resource Library** - Educational materials and support links

## 📁 Project Structure

```
├── front_end/           # Frontend (HTML, CSS, JavaScript)
│   ├── css/            # Stylesheets
│   │   ├── variables.css
│   │   ├── base.css
│   │   ├── components.css
│   │   ├── layout.css
│   │   ├── animations.css
│   │   ├── responsive.css
│   │   └── pages/      # Page-specific styles
│   ├── js/             # JavaScript
│   │   ├── utils.js
│   │   ├── main.js
│   │   ├── components/ # Reusable components
│   │   └── pages/      # Page-specific scripts
│   ├── assets/         # Images and media
│   └── *.html          # HTML pages
│
├── back_end/            # Backend (PHP)
│   ├── config/         # Configuration files
│   │   ├── config.php
│   │   └── database.php
│   ├── api/            # API endpoints
│   │   ├── newsletter.php
│   │   ├── stories.php
│   │   └── contact.php
│   └── logs/           # Application logs
│
└── database/            # Database
    ├── schema.sql      # MySQL schema
    └── README.md       # Database documentation
```

## 🚀 Getting Started

### Prerequisites

- Web server (Apache/Nginx)
- PHP 7.4+
- MySQL 5.7+
- Modern web browser

### Installation

1. **Clone or download** the project to your web server directory

2. **Set up the database**
   ```bash
   mysql -u root -p < database/schema.sql
   ```

3. **Configure the backend**
   - Edit `back_end/config/database.php` with your database credentials
   - Edit `back_end/config/config.php` for application settings

4. **Copy images**
   - Place your images in `front_end/assets/images/`
   - Required images:
     - hero-vitiligo.jpg
     - portrait-woman-vitiligo.jpg
     - portrait-man-vitiligo.jpg
     - child-vitiligo.jpg
     - hands-vitiligo.jpg
     - science-melanin.jpg
     - skin-pattern.jpg
     - community-global.jpg

5. **Access the site**
   - Open `front_end/index.html` in your browser
   - Or configure your web server to serve the front_end directory

## 🎨 Customization

### Colors
Edit CSS variables in `front_end/css/variables.css`:
```css
:root {
    --primary: hsl(35, 75%, 55%);
    --accent: hsl(15, 65%, 55%);
    /* ... */
}
```

### Fonts
The site uses:
- **Playfair Display** - Headings
- **Inter** - Body text

## 📱 Pages

| Page | Description |
|------|-------------|
| `index.html` | Home page with hero, features, and CTA |
| `about-vitiligo.html` | What is vitiligo |
| `types-causes.html` | Types and causes |
| `myths-facts.html` | Interactive myth-busting cards |
| `stories.html` | Community stories with filtering |
| `resources.html` | Support resources and guides |
| `contact.html` | Contact form |
| `404.html` | Error page |

## 🔒 Security Features

- Input sanitization
- CSRF protection ready
- XSS prevention
- SQL injection prevention (PDO prepared statements)
- Rate limiting ready
- CORS configuration

## 📊 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/newsletter.php` | POST | Subscribe to newsletter |
| `/api/stories.php` | GET | Get stories (with filtering) |
| `/api/stories.php` | POST | Submit a story |
| `/api/contact.php` | POST | Submit contact form |

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation
- Screen reader friendly
- Skip links
- Focus indicators
- Reduced motion support

## 📄 License

This project is for educational purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

---

Made with ❤️ for the global vitiligo community