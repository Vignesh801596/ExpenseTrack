# 4. Application Architecture

## 4.1 Architecture Overview

ExpenseTrack follows a client-server architecture based on the MERN stack. The main parts are the frontend, backend, and database. Each part has a separate responsibility, while communication between them allows the application to operate as one system.

## 4.2 Frontend Layer

The frontend is developed using React.js and Vite. It is responsible for presenting the application screens and receiving user input.

Typical responsibilities include:

- Displaying pages, forms, navigation, and dashboard information.
- Collecting information entered by the user.
- Sending HTTP requests to backend endpoints through Axios.
- Displaying responses returned by the backend.
- Presenting supported financial information using charts.

The frontend should not be treated as the authoritative location for sensitive business rules or database operations. Those responsibilities belong in the backend.

## 4.3 Backend Layer

The backend uses Node.js and Express.js. It receives requests from the frontend and performs the server-side work required by the application.

Its responsibilities include:

- Defining and handling API routes.
- Processing incoming request data.
- Performing the operations required by each supported feature.
- Communicating with MongoDB Atlas.
- Returning appropriate responses to the frontend.
- Applying the authentication checks present in the project.

The actual route names and internal modules should be understood from the backend source code.

## 4.4 Database Layer

MongoDB Atlas provides the database service identified for ExpenseTrack. The backend communicates with the database to store and retrieve application records. The database connection string is configuration data and should be supplied through an environment variable.

## 4.5 General Request Flow

A typical frontend-to-backend interaction follows this sequence:

1. The user performs an action in the React interface.
2. The frontend prepares the required request.
3. Axios sends the HTTP request to the backend.
4. Express receives the request and routes it to the relevant backend operation.
5. The backend performs the required processing and accesses MongoDB when necessary.
6. The backend sends a response.
7. The frontend uses the response to update the displayed interface.

## 4.6 Authentication Considerations

JWT is part of the project's authentication technology stack. In a typical JWT-based flow, the server validates user credentials and issues a token after successful authentication. Requests to protected resources then include a token that the backend verifies. The exact implementation details, including where the token is stored and how it is transmitted, must be confirmed from the actual source code.

## 4.7 Configuration and Security

Database connection strings, JWT secrets, and other private values should be configured locally through environment variables. A public GitHub repository should contain an example configuration file only when appropriate, not real secrets.

## 4.8 Architecture Summary

React.js and Vite provide the client interface, Node.js and Express.js provide server-side functionality, Axios supports HTTP communication, and MongoDB Atlas provides data storage. This separation makes the main responsibilities of the application easier to understand and maintain.
