## Project Backend Development

### Overview

Develop the entire backend for the TaskMaster product. This API will serve as the engine for the entire application, handling user accounts and managing projects as well as individual tasks. Develop a secure, RESTful API suitable for a real-world environment, applying a solid understanding of authentication and authorization principles.

### Features

* User registration and login.
* Password hashing using bcrypt.
* JWT authentication for protected routes.
* Create, read, update, and delete projects (CRUD).
* Create and retrieve tasks associated with projects.
* Update and delete individual tasks.
* Project ownership verification.
* Protected routes to prevent unauthorized access to user data.

### Technologies:

* Node.js – JavaScript runtime environment.
* Express.js – Backend framework for building RESTful APIs.
* MongoDB – NoSQL database.
* Mongoose – MongoDB object modeling.
* bcrypt – Password hashing and verification.
* jsonwebtoken (JWT) – Token generation and authentication.
* dotenv – Environment variable management.
* Postman – API testing.
* Git & GitHub – Version control.


### Installation

1. Install dependencies:
npm install
2. Create a .env file in the project root directory:

PORT=3001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

3. Start the development server:
npm run dev

4. The server runs at:
http://localhost:3001

### Data Models

* User:
- username
- email
- password

* Project:
- name
- description
- user 

* Task:
- title
- description
- status
- project 
- user 

### API Endpoints:

* Users:

- POST /api/users/register
- POST /api/users/login

* Projects:

- POST /api/projects
- GET /api/projects
- GET /api/projects/:id
- PUT /api/projects/:id
- DELETE /api/projects/:id

* Tasks:

- POST /api/projects/:projectId/tasks
- GET /api/tasks
- GET /api/projects/:projectId/tasks
- PUT /api/tasks/:id
- DELETE /api/tasks/:id

### Authentication

* TaskMaster uses JSON Web Tokens (JWT) to protect private routes.
* Users register with a username, email, and password.
* Passwords are hashed using bcrypt before being saved.
* Users log in with their email and password.
* A JWT is generated after successful login.
* Protected routes require the token in the Authorization header.

### Testing

- API endpoints can be tested using Postman or Insomnia.
- Testing screens are located in the 'images' folder.