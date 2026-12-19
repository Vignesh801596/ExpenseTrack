# 6. Running the Application

This guide explains the general process for starting ExpenseTrack. Confirm the exact npm scripts in the project's `package.json` files.

## 6.1 Start the Backend
1. Open a terminal in the repository.
2. Navigate to the backend directory, for example:
```bash
cd server
```
3. Start the backend using the development script defined in `server/package.json`. If the script is named `dev`, run:
```bash
npm run dev
```
Keep this terminal open.

## 6.2 Start the Frontend
1. Open a second terminal in the repository.
2. Navigate to the frontend directory, for example:
```bash
cd client
```
3. Start the frontend using the script defined in `client/package.json`. If the script is named `dev`, run:
```bash
npm run dev
```
Keep this terminal open.

## 6.3 Open the Application
Open the local URL printed by the frontend development server. Use the address shown in the terminal rather than assuming a port number.

## 6.4 Use the Application
After the application opens, use the available interface to sign in and access the finance-management features implemented in the project.

## 6.5 Troubleshooting Checks
- Confirm that dependencies are installed in the relevant folders.
- Confirm that the backend `.env` file contains the required local configuration.
- Confirm that MongoDB Atlas is reachable.
- Check terminal output for frontend or backend errors.
- Confirm that the frontend is configured to send requests to the correct backend address.
