# Expo Interview Starter 🚀

A comprehensive React Native Expo application designed to demonstrate core mobile development competencies. This project serves as a perfect starting point for learning or showcasing skills for technical interviews.

## 📱 Features

- **Authentication Flow**:
  - Login & Signup screens.
  - Form validation using `react-hook-form` and `zod`.
  - Mock authentication state managed via Context API.
  - Secure storage simulation with `AsyncStorage`.

- **Navigation**:
  - Built with **Expo Router** (File-based routing).
  - Tab navigation (Home, Profile).
  - Stack navigation (Details, Auth, Modals).
  - Protected routes (redirects unauthenticated users).

- **Data Fetching**:
  - API integration with `fetch` and custom hooks (`useFetch`).
  - Data display using `FlatList` with pull-to-refresh.
  - Loading and Error states.

- **State Management**:
  - Global theme management (Dark/Light mode) using **Zustand**.
  - Persisted state using `AsyncStorage`.

- **Modern UI/UX**:
  - Custom color palette (Indigo/Gray).
  - Reusable components (`Button`, `Card`).
  - Responsive layout and styling.

## 🛠 Tech Stack

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Storage**: [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- **Icons**: [Expo Vector Icons](https://icons.expo.fyi/)

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm or yarn

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/firas-saidi/react-native-app-comprehensive
    cd expo-interview-starter
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the app**:
    ```bash
    npx expo start
    ```

4.  **Run on device/emulator**:
    - Press `a` for Android Emulator.
    - Press `i` for iOS Simulator (macOS only).
    - Press `w` for Web.
    - Scan the QR code with the **Expo Go** app on your physical device.

## 📂 Project Structure

```
app/                # Screens and Navigation (Expo Router)
  (auth)/           # Authentication group (Login, Signup)
  (tabs)/           # Tab bar group (Home, Profile)
  details/          # Dynamic details route
  _layout.tsx       # Root layout and providers
components/         # Reusable UI components
constants/          # Colors and configuration
context/            # React Context (Auth)
hooks/              # Custom Hooks (useFetch)
store/              # Global State (Zustand)
```

## 🤝 Contributing

Feel free to fork this repository and submit pull requests to add more features or improvements!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
