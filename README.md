# Ido Tzror

# React Skills Test - Posts & Comments Application

A responsive React application built for assessing frontend development skills. The application fetches data from the public **JSONPlaceholder API**, presents it in a card-based layout, and implements client-side search filtering, detailed post & comment views, post creation, and local persistence.

---

## Features Implemented

### 1. Display Posts
- Fetches the list of posts from `https://jsonplaceholder.typicode.com/posts`.
- Displays post details (Title and Body) in a clean card format.

### 2. View Post Details & Comments
- Navigates to a dedicated detailed page (`/post/:id`) upon clicking a post.
- Fetches and displays post details along with its associated comments from `https://jsonplaceholder.typicode.com/comments?postId={id}`.
- Renders comments in a clean list format with author details.

### 3. Client-Side Search Functionality
- Real-time search bar filtering posts dynamically by title or body content without triggering extra network requests.

### 4. Add New Post
- Form allowing users to add a new post with `title` and `body` fields.
- Post creation via `POST https://jsonplaceholder.typicode.com/posts`.
- Instantly prepends newly created posts to the UI and persists them locally using `localStorage`.

### 5. Responsive Design & User Experience
- High-contrast, appealing user interface.
- Fully responsive on both desktop and mobile screens.
- Graceful loading states and error handling.

---

## Tech Stack & Requirements

- **Framework**: React 19 (Functional Components & Hooks)
- **Routing**: React Router (`react-router-dom` v7)
- **HTTP Client**: Axios
- **Icons & Styling**: Modern CSS with CSS variables
- **Build Tool**: Vite

---

## Getting Started

### Prerequisites
Make sure you have **Node.js** (v18 or higher) and **npm** installed on your machine.

### Installation & Running Locally

1. **Clone the repository**:
   ```bash
   git clone <REPOSITORY_URL>
   cd paygilant
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   Open your browser and navigate to `http://localhost:5173`.
