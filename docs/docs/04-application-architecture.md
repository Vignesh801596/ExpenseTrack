# 4. Application Architecture

## 4.1 Architecture Overview
ExpenseTrack follows a client-server architecture with a frontend layer, backend layer, and database layer.

## 4.2 Frontend Layer
The frontend is developed with React.js and Vite. It renders application pages, collects user input, displays financial information, sends HTTP requests using Axios, and presents charts with Recharts where applicable.

## 4.3 Backend Layer
The backend uses Node.js and Express.js. It receives and processes application requests, provides backend routes, handles authentication-related requests, communicates with the database, and returns responses to the frontend.

## 4.4 Database Layer
MongoDB Atlas is used for data storage. The backend communicates with the database when application data must be created, read, updated, or deleted.

## 4.5 General Request Flow
1. A user interacts with the React frontend.
2. The frontend sends an HTTP request using Axios.
3. Express receives the request.
4. The backend performs the required operation and accesses MongoDB when needed.
5. The backend returns a response.
6. The frontend updates the displayed information.

## 4.6 Authentication
JWT is included in the project's authentication stack. The exact token creation, storage, and verification flow should be described from the implemented source code rather than assumed.

## 4.7 Architecture Summary
React handles presentation, Express and Node.js handle backend processing, and MongoDB Atlas provides data storage. Axios supports communication between the frontend and backend.
