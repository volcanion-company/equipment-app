<div align="center">

# 🏭 Volcanion Device Management App

**Enterprise-grade mobile application for equipment management**

[![React Native](https://img.shields.io/badge/React%20Native-0.74.1-blue.svg)](https://reactnative.dev/)
[![Expo SDK](https://img.shields.io/badge/Expo%20SDK-51.0.0-000020.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Documentation](#-documentation) • [Screenshots](#-screenshots)

</div>

---

## 📋 Overview

Volcanion is a comprehensive mobile solution for managing industrial equipment, featuring QR code scanning, real-time inventory tracking, maintenance scheduling, and warehouse management. Built with React Native and TypeScript, it delivers a native-like experience on both iOS and Android platforms.

## ✨ Features

### 🎯 Core Functionality
- **📱 Equipment Management** - Complete CRUD operations with detailed information
- **📷 QR Code Scanner** - Instant equipment lookup with animated scanner frame
- **📊 Dashboard** - Real-time statistics with interactive charts
- **🔍 Search & Filter** - Advanced filtering by type, status, warehouse, and more
- **📦 Inventory Tracking** - Barcode-based inventory checking and reconciliation
- **🏭 Warehouse Operations** - Import/export transaction management
- **👥 Assignment Tracking** - Equipment assignment to employees with history
- **🔧 Maintenance Management** - Schedule and track repair requests

### 🎨 User Experience
- **🌓 Theme Support** - Automatic dark/light mode with smooth transitions
- **⚡ Offline Ready** - Local data caching with AsyncStorage
- **🔄 Auto Refresh** - Background data synchronization
- **✨ Smooth Animations** - Native animations with Reanimated
- **📱 Responsive Design** - Optimized for all screen sizes
- **♿ Accessibility** - WCAG compliant UI components

### 🔒 Security & Authentication
- **🔐 JWT Authentication** - Secure token-based authentication
- **🔄 Token Refresh** - Automatic token renewal
- **🛡️ Protected Routes** - Role-based access control
- **🚪 Session Management** - Secure logout with data cleanup

## 🛠 Tech Stack

### Frontend Framework
- **React Native 0.74.1** - Cross-platform mobile framework
- **Expo SDK 51.0.0** - Development platform and build tools
- **TypeScript 5.3.3** - Type-safe JavaScript

### Navigation & Routing
- **Expo Router 3.5.11** - File-based routing system
- **React Navigation** - Native navigation patterns

### State Management
- **Redux Toolkit 2.2.1** - Global state (auth, theme)
- **React Query 5.28.4** - Server state with caching
- **AsyncStorage 1.23.1** - Local persistence

### UI & Styling
- **React Native Paper 5.12.3** - Material Design 3 components
- **React Native Reanimated 3.10.1** - High-performance animations
- **React Native SVG 15.2.0** - Vector graphics support
- **Victory Native 37.0.1** - Data visualization charts

### Forms & Validation
- **React Hook Form 7.51.0** - Performant form management
- **Zod 3.22.4** - Schema validation
- **@hookform/resolvers 3.3.4** - Form resolver integration

### API & Networking
- **Axios 1.6.7** - HTTP client with interceptors
- **React Query DevTools** - API debugging

### Camera & Scanning
- **Expo Camera 15.0.5** - Camera access for QR scanning
- **Expo Barcode Scanner 13.0.1** - Barcode recognition
- **React Native QRCode SVG 6.3.0** - QR code generation
- **Expo Haptics 13.0.1** - Haptic feedback

### Development Tools
- **Jest 29.7.0** - Testing framework
- **React Native Testing Library 12.4.3** - Component testing
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript linting

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.0.0 or higher ([Download](https://nodejs.org/))
- **Yarn** package manager ([Install](https://yarnpkg.com/getting-started/install))
- **Git** version control ([Download](https://git-scm.com/))
- **Expo Go** app on your mobile device ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/volcanion-device-management-app.git
cd volcanion-device-management-app
```

2. **Install dependencies**
```bash
yarn install
```

3. **Configure environment**
```bash
# Create .env file from example
cp .env.example .env

# Edit .env and set your API URL
EXPO_PUBLIC_API_URL=https://your-backend-api.com/api
```

4. **Add assets**
- Place `icon.png` (1024x1024) in `assets/`
- Place `splash.png` (1284x2778) in `assets/`
- Place `adaptive-icon.png` (1024x1024) in `assets/`
- Place `favicon.png` (48x48) in `assets/`

### Running the App

```bash
# Start development server
yarn start

# Run on Android device/emulator
yarn android

# Run on iOS simulator (macOS only)
yarn ios

# Run in web browser
yarn web
```

### Development Mode

After running `yarn start`, you can:
- Press `a` to open on Android
- Press `i` to open on iOS simulator
- Press `w` to open in web browser
- Scan QR code with Expo Go app to run on physical device

## 📱 Usage

### First Time Setup

1. **Launch the app** on your device
2. **Create an account** or login with existing credentials
3. **Scan QR code** to add your first equipment
4. **Explore features** via the tab navigation

### Key Workflows

#### Scanning Equipment
1. Tap **Scan QR** tab
2. Point camera at equipment QR code
3. View equipment details instantly
4. Edit or update information

#### Adding Equipment
1. Navigate to **Equipment** tab
2. Tap **+ Add Equipment** button
3. Fill in required information
4. Save and generate QR code

#### Inventory Check
1. Go to **Inventory** tab
2. Create new inventory check
3. Scan items to verify
4. Complete check and review discrepancies

## 📂 Project Structure

```
volcanion-device-management-app/
├── app/                          # Expo Router screens
│   ├── (auth)/                  # Authentication screens
│   │   ├── login.tsx           # Login screen
│   │   └── register.tsx        # Registration screen
│   ├── (tabs)/                 # Main tab navigation
│   │   ├── index.tsx          # Dashboard
│   │   ├── scan.tsx           # QR Scanner
│   │   ├── equipment.tsx      # Equipment list
│   │   ├── inventory.tsx      # Inventory checks
│   │   └── profile.tsx        # User profile
│   ├── equipment/              # Equipment module
│   │   ├── detail.tsx         # Equipment detail
│   │   └── create.tsx         # Add/edit equipment
│   ├── warehouse/              # Warehouse module
│   ├── assignment/             # Assignment module
│   ├── inventory/              # Inventory module
│   ├── maintenance/            # Maintenance module
│   ├── _layout.tsx            # Root layout with providers
│   └── index.tsx              # Entry redirect
├── src/
│   ├── components/             # Reusable components
│   │   ├── StatusChip.tsx     # Status indicators
│   │   ├── Card.tsx           # Custom card component
│   │   ├── Loading.tsx        # Loading spinner
│   │   ├── ErrorState.tsx     # Error display
│   │   ├── EmptyState.tsx     # Empty state
│   │   ├── EquipmentListItem.tsx
│   │   └── QRCodeDisplay.tsx  # QR code generator
│   ├── constants/              # App constants
│   │   ├── theme.ts           # Theme colors
│   │   ├── config.ts          # App configuration
│   │   └── index.ts           # Constant exports
│   ├── hooks/                  # Custom React Query hooks
│   │   ├── useAuth.ts         # Authentication hooks
│   │   ├── useEquipment.ts    # Equipment CRUD hooks
│   │   ├── useWarehouse.ts    # Warehouse hooks
│   │   ├── useAssignment.ts   # Assignment hooks
│   │   ├── useInventory.ts    # Inventory hooks
│   │   ├── useMaintenance.ts  # Maintenance hooks
│   │   └── useDashboard.ts    # Dashboard data hooks
│   ├── services/               # API services
│   │   ├── axios.ts           # Axios instance with interceptors
│   │   ├── auth.service.ts    # Auth endpoints
│   │   ├── equipment.service.ts
│   │   ├── warehouse.service.ts
│   │   ├── assignment.service.ts
│   │   ├── inventory.service.ts
│   │   ├── maintenance.service.ts
│   │   └── dashboard.service.ts
│   ├── store/                  # Redux store
│   │   ├── index.ts           # Store configuration
│   │   ├── hooks.ts           # Typed hooks
│   │   └── slices/
│   │       ├── authSlice.ts   # Auth state
│   │       └── themeSlice.ts  # Theme state
│   ├── types/                  # TypeScript definitions
│   │   ├── auth.types.ts
│   │   ├── equipment.types.ts
│   │   ├── warehouse.types.ts
│   │   ├── assignment.types.ts
│   │   ├── inventory.types.ts
│   │   ├── maintenance.types.ts
│   │   ├── dashboard.types.ts
│   │   └── index.ts           # Type exports
│   └── utils/                  # Utility functions
│       ├── validationSchemas.ts  # Zod schemas
│       ├── formatters.ts      # Data formatters
│       └── test-utils.tsx     # Testing utilities
├── assets/                     # Static assets
│   ├── images/
│   └── fonts/
├── .env.example               # Environment variables template
├── .gitignore                # Git ignore rules
├── app.json                  # Expo configuration
├── babel.config.js           # Babel configuration
├── metro.config.js           # Metro bundler config
├── tsconfig.json             # TypeScript configuration
├── jest.config.js            # Jest configuration
├── jest.setup.js             # Jest setup
├── package.json              # Dependencies
├── README.md                 # This file
├── QUICKSTART.md            # Quick start guide
├── SETUP.md                 # Detailed setup guide
├── API_GUIDE.md             # API documentation
├── FEATURES.md              # Feature documentation
└── FIXES.md                 # Bug fixes log
```

## 📚 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Get up and running in 5 minutes
- **[SETUP.md](SETUP.md)** - Detailed installation and configuration
- **[API_GUIDE.md](API_GUIDE.md)** - Backend API requirements and endpoints
- **[FEATURES.md](FEATURES.md)** - Complete feature documentation
- **[FIXES.md](FIXES.md)** - Bug fixes and troubleshooting

## 🧪 Testing

```bash
# Run all tests
yarn test

# Run tests in watch mode
yarn test --watch

# Run tests with coverage
yarn test --coverage
```

## 🏗 Building for Production

### Android APK

```bash
# Install EAS CLI globally
npm install -g eas-cli

# Login to Expo
eas login

# Build Android APK
eas build --platform android --profile preview

# Build Android AAB for Play Store
eas build --platform android --profile production
```

### iOS

```bash
# Build iOS simulator
eas build --platform ios --profile preview

# Build iOS for App Store
eas build --platform ios --profile production
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
EXPO_PUBLIC_API_URL=https://api.example.com

# Optional: Enable debugging
EXPO_PUBLIC_DEBUG=false
```

### App Configuration

Edit `app.json` to customize:
- App name and slug
- Bundle identifier
- Version numbers
- Splash screen
- Icons
- Permissions

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Expo Team](https://expo.dev/) for the amazing development platform
- [React Native Paper](https://reactnativepaper.com/) for Material Design components
- [TanStack Query](https://tanstack.com/query) for powerful data synchronization
- [Victory](https://formidable.com/open-source/victory/) for beautiful charts

## 📞 Support

For support, email support@example.com or open an issue in the GitHub repository.

---

<div align="center">

**Built with ❤️ using React Native + TypeScript**

[Report Bug](https://github.com/yourusername/volcanion-device-management-app/issues) · [Request Feature](https://github.com/yourusername/volcanion-device-management-app/issues)

</div>
