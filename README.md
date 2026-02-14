# 🛒 Shopping Cart

A modern, full-featured e-commerce shopping cart application built with React and Redux. This project showcases best practices in state management, component architecture, and user experience design.

## ✨ Features

- **Product Catalog** - Browse and view detailed product information
- **Shopping Cart** - Add, remove, and update product quantities with real-time updates
- **Checkout Flow** - Seamless checkout experience with order review
- **User Profiles** - Manage user information and order history
- **State Management** - Centralized state management using Redux Toolkit
- **Responsive Design** - Mobile-friendly interface using modern CSS
- **Routing** - Client-side routing with React Router for smooth navigation
- **Code Quality** - ESLint configuration for consistent code standards

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn** package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Shopping_cart
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port Vite assigns).

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CartItem.jsx    # Shopping cart item display
│   ├── Navbar.jsx      # Navigation bar
│   └── ProductCard.jsx # Product card component
├── pages/              # Page components
│   ├── Cart.jsx        # Shopping cart page
│   ├── Checkout.jsx    # Checkout page
│   ├── Home.jsx        # Home/products listing page
│   ├── ProductDetails.jsx # Individual product details
│   └── Profile.jsx     # User profile page
├── context/            # React Context setup
│   └── UserContext.jsx # User context provider
├── redux/              # Redux store configuration
│   ├── cartSlice.jsx   # Cart state slice
│   └── store.jsx       # Redux store setup
├── App.jsx            # Root application component
├── main.jsx           # Application entry point
└── index.css          # Global styles
```

## 🛠️ Available Scripts

- **`npm run dev`** - Start development server with hot module replacement
- **`npm run build`** - Build optimized production bundle
- **`npm run lint`** - Run ESLint to check code quality
- **`npm run preview`** - Preview production build locally

## 🏗️ Architecture

### State Management

This project uses **Redux Toolkit** for centralized state management:
- Cart state is managed in `cartSlice.jsx`
- Redux store is configured in `store.jsx`
- User context is handled separately for user-specific data

### Routing

Navigation is handled by **React Router** v7, enabling:
- Client-side routing without page reloads
- Dynamic page transitions
- Nested route support

### Component Structure

The application follows a component-based architecture:
- **Presentational Components** - UI-focused components (CartItem, ProductCard, Navbar)
- **Container Components** - Logic-focused page components
- **Context Providers** - Global state providers

## 🎨 Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| React | 19.2.0 | UI library |
| Redux Toolkit | 2.11.2 | State management |
| React Router | 7.13.0 | Client-side routing |
| Vite | 7.3.1 | Build tool & dev server |
| React DOM | 19.2.0 | React DOM rendering |
| React Redux | 9.2.0 | Redux React bindings |
| ESLint | 9.39.1 | Code linting |

## 📋 Development

### Code Standards

This project uses ESLint to maintain code quality. Run the linter with:
```bash
npm run lint
```

### Building for Production

Create an optimized production build:
```bash
npm run build
```

The build artifacts will be generated in the `dist` folder.

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For support, questions, or feedback, please feel free to open an issue in the repository.
