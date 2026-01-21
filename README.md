# Restaurant Order System

A beautiful, animated React application for restaurant menu browsing and ordering with a stunning UI/UX experience.

## Features

- 🎁 Animated gift box menu reveal
- 🍽️ Bento grid layout for menu categories
- 🎨 Smooth animations using Framer Motion
- 📱 Fully responsive design
- 💫 Interactive item popups with details
- 🛒 Add to cart functionality with success animations
- 💰 INR currency support

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 18.x or higher recommended)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **npm** (comes with Node.js)
  - Verify installation: `npm --version`

## Installation & Setup

1. **Clone or copy the project folder**
   ```bash
   cd restaurant-order
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

   This will install all required packages including:
   - React 19.x
   - Vite (build tool)
   - Framer Motion (animations)
   - Other development dependencies

## Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will start and be available at:
- **Local**: http://localhost:5173 (or next available port)
- **Network**: Use the network URL shown in terminal to access from other devices

The dev server includes:
- Hot Module Replacement (HMR) - changes reflect instantly
- Fast refresh for React components

### Build for Production

Create an optimized production build:

```bash
npm run build
```

The build output will be in the `dist` folder.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
restaurant-order/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx       # Navigation header
│   │   ├── MenuBox.jsx      # Main menu container
│   │   ├── CategorySection.jsx  # Category cards
│   │   ├── MenuItem.jsx     # Individual menu items
│   │   ├── ItemPopup.jsx    # Item detail popup
│   │   ├── SuccessMessage.jsx   # Order confirmation
│   │   └── FloatingElements.jsx # Background effects
│   ├── data/
│   │   └── menuData.js      # Menu items and categories
│   ├── App.jsx              # Main app component
│   ├── App.css              # Global styles
│   └── main.jsx             # Entry point
├── public/                  # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

## Customization

### Adding Menu Items

Edit `src/data/menuData.js` to add or modify menu items:

```javascript
{
  id: 23,
  name: "Your Dish Name",
  price: 399,  // Price in INR
  description: "Dish description",
  image: "https://your-image-url.com/image.jpg"
}
```

### Changing Colors

Update color variables in component CSS files or modify the category colors in `menuData.js`:

```javascript
color: "#4ecdc4"  // Category accent color
```

### Modifying Animations

Animation settings are in component files using Framer Motion. Adjust `transition` properties:

```javascript
transition={{ duration: 0.8, ease: "easeInOut" }}
```

## Troubleshooting

### Port Already in Use

If port 5173 is busy, Vite will automatically use the next available port (5174, 5175, etc.)

### Dependencies Installation Fails

Try clearing npm cache:
```bash
npm cache clean --force
npm install
```

### Build Errors

Make sure you're using Node.js version 18 or higher:
```bash
node --version
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **React 19** - UI library
- **Vite 5** - Build tool and dev server
- **Framer Motion 12** - Animation library
- **CSS3** - Styling with gradients and animations

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please check:
1. Node.js and npm are properly installed
2. All dependencies are installed (`npm install`)
3. No port conflicts exist
4. Browser console for any errors

---

**Enjoy your restaurant ordering experience! 🍽️✨**
