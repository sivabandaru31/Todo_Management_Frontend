# Todo Management System – Frontend 🚀

A responsive Todo Management Application developed using **React.js** and **Bootstrap**. This project allows users to create, view, and update Todo tasks through an interactive user interface integrated with a Spring Boot REST API.

## 📌 Project Overview

The Todo Management System is a Full Stack Development project designed to manage daily tasks efficiently.

The frontend is developed using React.js with reusable components, React Hooks, Axios for API communication, and React Router for navigation.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| Bootstrap 5 | UI styling and responsive design |
| HTML5 | Application structure |
| CSS3 | Custom styling |
| Axios | REST API integration |
| React Router DOM | Client-side navigation |
| Vite | Development server and build tool |
| Git & GitHub | Version control |

## ✨ Features

### 1. Todo Management
- Create new Todo tasks.
- View the list of Todo tasks.
- Update existing Todo details.
- Manage Todo title and description.
- Track Todo completion status (Yes/No).

### 2. React Components
- **HeaderComponent:** Navigation bar for the application.
- **FooterComponent:** Footer section with copyright information.
- **TodoComponent:** Form for creating Todo tasks.
- **ListTodoComponent:** Displays the Todo list and available actions.
- Reusable and modular component structure.

### 3. React Concepts Implemented
- Functional Components
- React Hooks (`useState`)
- Controlled Components
- Event Handling (`onChange`, `onSubmit`)
- Form Handling
- State Management
- React Router Navigation
- Props and Component Reusability

### 4. API Integration
- Axios for HTTP communication.
- Integration with Spring Boot REST APIs.
- Sending Todo data to the backend.
- Handling API responses using Promises (`then()` and `catch()`).
- Navigation after successful operations.

### 5. User Interface
- Responsive Bootstrap layout.
- Structured forms and input fields.
- Styled action buttons.
- Navigation header and footer.

## 📂 Project Structure

```text
todo-ui/
│
├── public/
│
├── src/
│   │
│   ├── Components/
│   │   ├── HeaderComponent.jsx
│   │   ├── FooterComponent.jsx
│   │   ├── TodoComponent.jsx
│   │   └── ListTodoComponent.jsx
│   │
│   ├── Services/
│   │   └── TodoService.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

*Note: The structure above represents the main application files. Additional files may exist in the project.*

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Spring Boot backend application

### Step 1: Clone the Repository

```bash
git clone https://github.com/sivabandaru31/Todo_Management_Frontend.git
```

### Step 2: Navigate to Project Directory

```bash
cd Todo_Management_Frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start React Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Open the local URL displayed in your terminal, for example:

```text
http://localhost:3000
```

## 🔗 Backend Integration

This frontend communicates with a Spring Boot backend through REST APIs using Axios.

**Backend Technologies:**
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- REST APIs

The backend handles business logic, database operations, and Todo data persistence.

## 🖥️ Application Workflow

1. User opens the Todo Management Application.
2. User navigates through the application.
3. User enters Todo title and description.
4. User selects the completion status.
5. User submits the form.
6. React sends the request to the Spring Boot backend using Axios.
7. Backend processes the request and stores the data in MySQL.
8. User can view and update Todo tasks.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building frontend applications using React.js.
- Understanding React Hooks and state management.
- Creating reusable functional components.
- Handling forms and user events.
- Integrating frontend applications with REST APIs.
- Using Axios for HTTP requests.
- Implementing navigation with React Router.
- Designing responsive user interfaces with Bootstrap.
- Managing source code using Git and GitHub.

## 🚀 Future Enhancements

- Implement delete Todo functionality.
- Improve form validation and error handling.
- Add user authentication and authorization.
- Improve UI/UX and responsiveness.
- Add search and filtering functionality.

## 👨‍💻 Developer

**Siva Krishna**

B.Tech Computer Science and Engineering

Interested in Java Full Stack Development and building real-world applications.

**GitHub:** https://github.com/sivabandaru31

---



1. Header Component

- Navigation bar.
- Application title: Todo Management Application.
- Bootstrap dark navbar styling.

- 
  2. Add Todo Component
- Enter Todo title.
- Enter Todo description.
- Select completion status (Yes/No).
- Save Todo using a submit button.
- React useState for form state management.
- 
  3. Todo List Component
- Display Todo records in a table.
- Show Todo information.
- Provide Update buttons for individual records.
  4. Update Todo Component
  
- Select an existing Todo.
- Modify title and description.
- Change completion status.
- Update the existing record.
  5. Footer Component
- Copyright information.
- Consistent application layout.

- ✨ Features

- 

1. Create Todo
Add new tasks.
Enter Todo title and description.
Set initial completion status.

2. View All Todos
Display all available tasks.
Fetch Todo records from the MySQL database.
Show title, description, and completion status.

3. Fetch Todo by ID
Retrieve an individual Todo using its unique ID.
Display existing Todo details in the update form.

4. Update Todo
Edit existing Todo information.
Update title and description.
Modify completion status.
Save updated information in the database.

5. Delete Todo
Delete existing Todo records using their unique ID.
Refresh the Todo list after deletion.

7. Complete Todo
Mark a task as completed.
Update completion status to true.
Display YES in the Todo list.

7. Incomplete Todo
Mark a completed task as incomplete.
Update completion status to false.
Display NO in the Todo list.

🏗️ Application Architecture

The application follows a three-layer architecture:

          React.js Frontend
                 |
                 |
             Axios
                 |
                 |
        REST API Communication
                 |
                 |
       Spring Boot Backend
                 |
          Spring Data JPA
                 |
             Hibernate
                 |
                 |
           MySQL Database

🔗 REST API Endpoints

Base URL:

http://localhost:8081/api/todos

HTTP Method

Endpoint

Description

POST

/api/todos

Create Todo

GET

/api/todos

Get All Todos

GET

/api/todos/{id}

Get Todo By ID

PUT

/api/todos/{id}

Update Todo

DELETE

/api/todos/{id}

Delete Todo

PATCH

/api/todos/{id}/complete

Complete Todo

PATCH

/api/todos/{id}/in-complete

Incomplete Todo

![Uploading imag![Uploading Todo Management System Banner.png…]()
e.png…]()

⭐ If you find this project useful, consider giving the repository a star!

**Thank you for visiting my project!**
