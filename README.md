
# 📌 Project Showcase Application
DEMO
https://tracymboya-coder.github.io/react-lab-/

## 📖 Overview

This is a **Single Page Application (SPA)** built with React that allows users to view and manage a collection of projects. Users can browse existing projects, add new ones through a form, and view detailed information for each project using client-side routing.

The application demonstrates modern web development practices including component-based architecture, state management with hooks, and API interaction using fetch.

---

## 🚀 Features

* 🏠 **Landing Page**

  * Displays a list of all projects
* ➕ **Add Project Form**

  * Users can dynamically add new projects
* 🔍 **Project Details Page**

  * View more information about a selected project
* 🔗 **Client-side Routing**

  * Seamless navigation without page reloads
* 📱 **Responsive Design**

  * Works across different screen sizes
* 🌐 **API Integration**

  * Fetch and store project data using a REST API

---

## 🛠️ Technologies Used

* React (Vite)
* JavaScript (ES6+)
* HTML5 & CSS3
* React Router DOM
* JSON Server (Mock API)

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectList.jsx
│   └── ProjectForm.jsx
│
├── pages/
│   ├── Home.jsx
│   └── ProjectDetails.jsx
│
├── hooks/
│   └── useProjects.js
│
├── styles/
│   ├── App.css
│   ├── Card.css
│   └── Form.css
│
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation & Setup

1. **Clone the repository**

```bash
git clone <your-repo-link>
cd project-showcase
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm run dev
```

---

## 🗄️ Setting Up the API (JSON Server)

1. Install JSON Server:

```bash
npm install -g json-server
```

2. Create a `db.json` file:

```json
{
  "projects": []
}
```

3. Run the server:

```bash
json-server --watch db.json --port 3000
```

---

## 🔌 API Endpoint

```
GET    /projects
POST   /projects
```

---

## 🧠 Key Concepts Demonstrated

* React Components and Props
* useState & useEffect Hooks
* Custom Hooks (useProjects)
* Form Handling in React
* Event Handling
* Fetch API for data interaction
* Client-side Routing with React Router
* Separation of Concerns (components, hooks, styles)

---

## 🎯 Learning Outcomes

By completing this project, you will:

* Understand how to build a SPA using React
* Learn how to manage and share state across components
* Gain experience working with APIs
* Improve your UI structuring and styling skills
* Practice writing clean and maintainable code

---

## 🔮 Future Improvements

* Add edit and delete functionality
* Add images to projects
* Improve UI with animations
* Add user authentication
* Deploy the application online

---

## 👨‍💻 Author

Your Name

---

## 📄 License

This project is for educational purposes.
