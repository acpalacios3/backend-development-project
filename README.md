## Project Backend Development

### Overview

Develop the entire backend for the TaskMaster product. This API will serve as the engine for the entire application, 
handling user accounts and managing projects as well as individual tasks.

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

### Data Models

* User:
username
email
password

* Project:
name
description
user 

* Task:
title
description
status
project 
user 

### API Endpoints:

* Users:

POST /api/users/register
POST /api/users/login

* Projects:

POST /api/projects
GET /api/projects
GET /api/projects/:id
PUT /api/projects/:id
DELETE /api/projects/:id

* Tasks:

POST /api/tasks
GET /api/tasks
GET /api/tasks/:id
PUT /api/tasks/:id
DELETE /api/tasks/:id