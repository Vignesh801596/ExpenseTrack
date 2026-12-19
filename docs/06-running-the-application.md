# 6. Running the Application

This document explains the general steps for starting the ExpenseTrack frontend and backend in a local development environment. The exact npm script names must be confirmed from the project's `package.json` files.

## 6.1 Check the Configuration

Before starting the application:

- Confirm that frontend and backend dependencies have been installed.
- Confirm that the backend `.env` file is present in the expected location.
- Check that the MongoDB connection string and other required values are configured.
- Confirm that the frontend is configured to communicate with the correct backend address.

Do not share private environment values in screenshots or public documentation.

## 6.2 Start the Backend Server

Open a terminal at the project root and navigate to the backend directory. For example, if the folder is named `server`:

```bash
cd server
```

Check the `scripts` section of `server/package.json`. If it defines a development script named `dev`, start the backend with:

```bash
npm run dev
```

If the project defines another script, use that exact script instead. Keep the terminal open and check the output for startup or database-connection errors.

## 6.3 Start the Frontend Development Server

Open a second terminal at the project root and navigate to the frontend directory. For example, if it is named `client`:

```bash
cd client
```

If `client/package.json` defines a Vite development script named `dev`, run:

```bash
npm run dev
```

Keep this terminal open while using the application.

## 6.4 Open the Application

After the frontend development server starts, it prints a local address in the terminal. Open that exact address in a web browser. Do not assume a port number because it can be different depending on the project's configuration.

## 6.5 Basic Usage Flow

Once the application opens, use the available screens and follow the normal user flow supported by the current build. This may include signing in, opening the dashboard, entering income or expense records, and reviewing available budget, savings, or report sections.

Only describe or demonstrate actions that are actually available in the submitted version.

## 6.6 Common Troubleshooting Checks

**Frontend does not start:** Check that frontend dependencies are installed and that the command matches the scripts in `package.json`.

**Backend does not start:** Review the terminal error, confirm backend dependencies, and check the configured environment variables.

**Database connection fails:** Verify the MongoDB connection string, database user permissions, and Atlas network-access settings.

**Frontend cannot reach the backend:** Check the backend address configured in the frontend and confirm that the backend server is running.

## 6.7 Stopping the Servers

When development is complete, stop each running development server from its terminal using the terminal's interrupt command, commonly `Ctrl+C`.
