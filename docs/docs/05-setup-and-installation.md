# 5. Setup and Installation

This guide describes the general setup process. Use the actual directory names and scripts from the repository.

## 5.1 Prerequisites
- Node.js and npm
- Git
- Visual Studio Code or another code editor
- Access to the project's MongoDB Atlas database

## 5.2 Clone the Repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_REPOSITORY_FOLDER
```
Replace the placeholders with the repository URL and folder name.

## 5.3 Install Dependencies
Check the repository structure to identify the frontend and backend folders.

For the frontend, for example:
```bash
cd client
npm install
```

For the backend, open a separate terminal from the repository root:
```bash
cd server
npm install
```

If the actual folder names differ, use the names present in the repository.

## 5.4 Configure Environment Variables
Check the backend `.env.example` file, if provided. Create a local `.env` file in the location expected by the backend and copy the required variable names from the example.

Set the values required by the source code, such as the database connection string, JWT secret, and server port if applicable.

**Do not commit `.env` files containing credentials or secrets.**

## 5.5 Database Configuration
1. Sign in to MongoDB Atlas.
2. Confirm that the required database and database user are configured.
3. Copy the database connection string.
4. Add it to the matching environment variable in the local backend `.env` file.
5. Confirm that the backend can connect to the database.

## 5.6 Verify Project Scripts
Open the `package.json` file in each application folder. Use the scripts defined there when starting the project. The exact commands may differ.
