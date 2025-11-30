# Toggle Component - Figma Design Implementation

A React.js application implementing a toggle switch component based on a Figma design. The component supports multiple variants including different sizes, themes, and states.

## Features

- **Sizes**: Small (sm) and Medium (md)
- **Themes**: Light and Dark
- **States**: Default, Hover, Focus, and Disabled
- **Toggle States**: Pressed (on) and Unpressed (off)
- **SCSS** styling with modular component structure

## Project Structure

```
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── switch/             # Switch component
│   │   ├── switch.jsx      # Component logic
│   │   ├── switch.scss     # Component styles
│   │   └── svg-assets.js   # SVG icon assets
│   ├── App.jsx             # Main app component
│   ├── App.scss            # App styles
│   ├── index.js            # Entry point
│   └── index.scss          # Global styles
└── build/                 # Production build (generated)
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

This will start the development server at `http://localhost:3000`.

### Build

```bash
npm run build
```

This will create an optimized production build in the `build/` folder.

## Component Usage

```jsx
import Switch from './switch/switch';

// Example usage
<Switch 
  pressed={true} 
  size="md" 
  theme="Dark" 
  state="Default" 
/>
```

### Props

- `pressed` (boolean, default: `false`): Whether the toggle is in the "on" state
- `size` ("sm" | "md", default: `"sm"`): Size of the toggle
- `theme` ("Light" | "Dark", default: `"Dark"`): Color theme
- `state` ("Default" | "Hover" | "Focus" | "Disabled", default: `"Default"`): Interactive state

## Technology Stack

- **React 18** - UI library
- **Create React App** - Build tooling
- **SCSS** - Styling with Sass
- **JavaScript (JSX)** - Component logic

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## License

MIT
# figma-test
