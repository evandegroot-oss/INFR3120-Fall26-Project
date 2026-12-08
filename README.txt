# Task Management Website

Course: INFR3120 – Web and Script Programming  
Project: INFR3120 Fall 2026 Project  
Group Members: Evan, Kieron, Marco

## Group Information

Evan DeGroot - 101018587

Kieron Edwards - 101007270

Marco Ye - 100974472

## Project Description

The Task Management Website is a web application designed to help users create, organize, and manage their tasks.

The application allows users to register for an account, log in, and access their own personal task dashboard. Users can create, view, edit, and delete tasks, with task information stored persistently in a MongoDB database.

Each task is associated with the user who created it, allowing users to manage their own tasks independently.

## Features

- User registration and login functionality.
- Secure password hashing using bcryptjs when creating user accounts.
- Session-based user authentication and logout functionality.
- Create new tasks using an input form.
- Enter a task title, description, due date, and priority.
- Display created tasks in a dashboard table.
- Assign a default Pending status to newly created tasks.
- Update existing task information, including status and priority.
- Delete existing tasks.
- Store task and user information in a MongoDB database.
- Associate each task with its respective user account.
- Restrict task access and management to the logged-in user.
- Navigate the website using the navigation bar.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- EJS
- Bootstrap
- Font Awesome
- MongoDB
- Mongoose
- bcryptjs

## Project Structure

- app.js – Main Express application configuration, including middleware, session management, and route setup.
- server.js – Starts the web server.
- config/mongoose.js – Configures the connection to the MongoDB database.
- models/task.js – Defines the task schema and its database fields.
- models/user.js – Defines the user schema and its database fields.
- routes/index.js – Handles the main application routes, including task creation, editing, deletion, and user-specific task access.
- routes/users.js – Handles user registration, login, and logout functionality.
- views – Contains EJS webpage templates.
- views/partials – Contains reusable webpage sections.
- public – Contains CSS, JavaScript, images, and other public files.
- package.json – Contains project dependencies and scripts.

## Current Limitations

- The application requires a valid MongoDB connection string and session secret to be configured through environment variables before it can run.
- User sessions are configured to expire after one hour.

## External Sources and Acknowledgements

The following external resources were referenced during development:

1. https://courses.taltech.akaver.com/javascript/lectures/express-02  
   Used as a reference for POST route handling and accessing submitted form information through req.body.

2. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach  
   Used as a reference for the JavaScript forEach() method when displaying individual tasks in the dashboard.

3. Bootstrap  
   https://getbootstrap.com/docs/4.1/content/tables/  
   Used as a reference for Bootstrap table styling, including striped rows, borders, and dark table styling.

4. Font Awesome  
   https://fontawesome.com/  
   Used as the icon library for icons throughout the website.

5. Password Hashing Using bcrypt  
   https://medium.com/@bhupendra_Maurya/password-hashing-using-bcrypt-e36f5c655e09  
   Used as a reference for implementing password hashing with bcrypt, including the use of salt rounds to securely hash user passwords before storing them in the database.