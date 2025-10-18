# Talky-Wolky

A modern, push-to-talk voice application inspired by Google's Material Design. Built with Node.js, Express, Socket.IO, React, and TypeScript.

## Features

- **Real-time Voice Rooms**: Create or join public or password-protected voice chat rooms.
- **Push-to-Talk (PTT)**: Hold the spacebar or click the main button to stream your microphone audio.
- **Live Participant List**: See who's in the room and who's currently talking.
- **Modern Design**: A clean, calm, and accessible interface inspired by Material Design.
- **PWA Enabled**: Installable on your desktop or mobile device with offline support.
- **LAN Mode**: Run the application on your local network without needing an internet connection.

## Tech Stack

- **Monorepo**: `pnpm` workspaces
- **Backend**: Node.js, Express, Socket.IO
- **Frontend**: React (Vite), Zustand, TypeScript
- **Styling**: Pure CSS with Custom Properties (CSS Variables)

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- `pnpm` package manager

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd talky-wolky
    ```

2.  **Install dependencies:**

    Use `pnpm` to install dependencies in the root directory. This will also install dependencies for all the workspaces (`apps/server`, `apps/web`, etc.).

    ```bash
    pnpm install
    ```

### Running the Application

To start both the server and the web client in development mode, run the following command from the root directory:

```bash
pnpm dev
```

This will:

- Start the backend server on `http://localhost:3000`.
- Start the frontend development server on `http://localhost:5173` and proxy requests to the backend.

Open your browser and navigate to `http://localhost:5173` to use the application.

### LAN Usage

To use Talky-Wolky on your local network with other devices:

1.  Find your computer's local IP address (e.g., `192.168.1.100`).
2.  Start the development server as usual (`pnpm dev`).
3.  On other devices connected to the same network, open a browser and navigate to `http://<your-ip-address>:5173`.

## Troubleshooting

-   **Microphone Permissions**: If you can't be heard, make sure you've granted microphone permissions to the website in your browser's settings.
-   **Firewall**: Ensure that your firewall is not blocking connections on the ports used by the application (3000 and 5173).

## Project Structure

The project is a monorepo with the following structure:

```
talky-wolky/
├── apps/
│   ├── server/   # Node.js + Express + Socket.IO backend
│   └── web/      # React (Vite) frontend
├── shared/
│   ├── types/    # Shared TypeScript interfaces
│   └── config/   # Shared configuration
└── package.json  # Root package.json with workspace scripts
```

## Available Scripts

-   `pnpm dev`: Starts both the server and web client in development mode.
-   `pnpm build:all`: Builds all applications in the workspace.
-   `pnpm lint`: Lints the code in all applications.
-   `pnpm test`: Runs tests in all applications.