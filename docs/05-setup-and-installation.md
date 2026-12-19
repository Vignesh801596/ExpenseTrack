# 5. Setup and Installation

This guide describes the general process for preparing ExpenseTrack in a local development environment. Folder names and commands can differ between projects, so confirm them against the repository before running the commands.

## 5.1 Prerequisites

Install or prepare the following:

- **Node.js and npm:** required to install packages and run JavaScript applications.
- **Git:** required to clone the repository and manage source-code changes.
- **Visual Studio Code:** or another code editor for opening the project.
- **MongoDB Atlas access:** required if the application uses the configured cloud database.

After installing Node.js, verify the installation:

```bash
node --version
npm --version
```

## 5.2 Clone the GitHub Repository

Open a terminal and run:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the downloaded project directory:

```bash
cd YOUR_REPOSITORY_FOLDER
```

Replace the placeholders with the actual repository URL and local folder name.

## 5.3 Identify the Project Folders

Inspect the repository to identify the frontend and backend directories. In this guide, the names `client` and `server` are examples. If the repository uses different names, use the actual directory names.

Also inspect the `package.json` file in each application directory. It lists the dependencies and scripts available for that part of the project.

## 5.4 Install Backend Dependencies

If the backend folder is named `server`, run:

```bash
cd server
npm install
```

This installs the packages declared in the backend package manifest.

## 5.5 Install Frontend Dependencies

Open a second terminal from the repository root. If the frontend folder is named `client`, run:

```bash
cd client
npm install
```

This installs the packages declared in the frontend package manifest.

## 5.6 Configure Environment Variables

Check whether the backend contains an `.env.example` file. Use it to identify the required variable names. Create a local `.env` file in the location expected by the backend and supply the correct values.

Typical configuration may include a MongoDB connection string, a JWT secret, and a server port. The exact names must be copied from the project's own example file and source code; do not guess them.

Never commit a real `.env` file containing credentials or secrets to a public GitHub repository. Keep the local file excluded through `.gitignore`.

## 5.7 Configure Database Access

1. Sign in to MongoDB Atlas.
2. Confirm that the database deployment and database user are available.
3. Check the network-access settings for the development environment.
4. Copy the database connection string.
5. Add it to the correct environment variable in the local backend configuration.
6. Start the backend and check whether the database connection succeeds.

## 5.8 Installation Check

Before running the application, confirm that dependencies are installed in both required folders, environment variables are configured, and the database is accessible. If an installation command fails, read the terminal error and check the relevant `package.json` before changing project files.
