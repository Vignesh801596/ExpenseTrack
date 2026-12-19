# 3. Technologies Used

ExpenseTrack uses technologies from the MERN stack along with supporting tools and libraries. Each technology has a role in building, running, or connecting the application.

## 3.1 React.js – Frontend Library

React.js is used to build the frontend user interface. It supports a component-based approach, allowing the interface to be divided into smaller reusable parts. Components can represent pages, forms, navigation elements, dashboard sections, and other interface elements.

## 3.2 Vite – Frontend Development Tool

Vite is used as the frontend development and build tool. It provides the development server and build process for the React application. The commands used to start or build the frontend are defined in the frontend `package.json` file.

## 3.3 Node.js – Backend Runtime

Node.js provides the JavaScript runtime used to execute the backend application. It allows JavaScript to be used outside the browser for server-side operations.

## 3.4 Express.js – Backend Framework

Express.js is used to build the backend web application. It supports the handling of HTTP requests and routes, allowing the frontend to communicate with backend functionality through API endpoints.

## 3.5 MongoDB Atlas – Database

MongoDB Atlas is the cloud database platform identified for the project. The backend connects to the database using the configured connection string. Database credentials and other private configuration values should be stored in environment variables rather than committed to a public repository.

## 3.6 Axios – HTTP Client

Axios is used for HTTP communication between the frontend and backend. It allows the frontend to send requests and process responses from backend endpoints.

## 3.7 JSON Web Token (JWT) – Authentication

JWT is included in the project's authentication stack. It is commonly used to represent authenticated access between a client and server. The exact token-generation, storage, and verification behavior should follow the implementation in the project's source code.

## 3.8 Recharts – Data Visualization

Recharts is included for presenting supported financial information in charts. Visual reports can make numerical information easier to review, but the chart types and displayed values should match the actual application.

## 3.9 Technology Summary

| Area | Technology | Purpose |
|---|---|---|
| Frontend | React.js | Builds the user interface |
| Frontend tooling | Vite | Runs and builds the frontend |
| Backend runtime | Node.js | Executes server-side JavaScript |
| Backend framework | Express.js | Handles routes and requests |
| Database | MongoDB Atlas | Stores application data |
| HTTP client | Axios | Connects frontend and backend |
| Authentication | JWT | Supports authenticated access |
| Charts | Recharts | Displays supported data visually |

## 3.10 Development Environment

The project can be opened and maintained using a code editor such as Visual Studio Code. Git is used for source-code version control and GitHub is used to host the project repository.
