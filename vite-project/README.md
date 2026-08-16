# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Personal Project Showcase App

## Project Overview

The Personal Project Showcase App is a React-based web application that allows users to view a collection of projects, add new projects dynamically, and search for projects.

The application was developed based on the provided project showcase design mock-up. The design was used as inspiration for the layout, spacing, borders, project cards, and overall appearance.

The project focuses on using React fundamentals such as functional components, props, state management, event handling, array methods, and responsive CSS.

---

## Features

### 1. Landing Page

The application provides a landing page that displays the user's projects.

Each project contains:

- Project title
- Project description
- Image placeholder

Projects are displayed using reusable React components.

### 2. Add New Projects

Users can add a new project using the **Add Project** form.

The form contains:

- Project title
- Project description
- Add button

When the user submits the form, the new project is added to the project list without refreshing the page.

### 3. Search Projects

The application provides a search field that allows users to search for projects.

The search feature dynamically filters projects based on:

- Project title
- Project description

The search is not case-sensitive.

For example, searching for:

```text
React
src/
├── components/
│   ├── Header.jsx
│   ├── AddProject.jsx
│   ├── SearchProjects.jsx
│   ├── ProjectList.jsx
│   └── ProjectCard.jsx
├── App.jsx
├── App.css
└── main.jsx