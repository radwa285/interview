
# 👥 Users Management System (React + Next.js)

This is a small ERP-like frontend project that demonstrates user management functionality including listing, searching, filtering, and viewing user details.

---

## 📌 Features

- Fetch users from API
- Display users in a responsive table
- Search users by **name** and **email** (real-time)
- Filter users by **city**
- View full user details in a modal
- Loading / Error / Empty states handling

---

## 🧠 Tech Stack

- Next.js (App Router)
- React Hooks
- JavaScript
- CSS (custom styling)
- React Bootstrap (Modal)

---

## 📁 Project Structure

```txt id="p1"
src/
  app/
    page.js

  components/
    userTable.js
    userData.js
    searchBar.js
    cityFilter.js

  services/
    userApi.js

  styles/
    userTable.css
    userData.css
``` id="p2"

---

## 🚀 Getting Started

```bash
npm install
npm run dev

then open  'http://localhost:3000'

API Used : "https://jsonplaceholder.typicode.com/users"

🧩 Key Decisions
Managed state using React hooks
Avoided unnecessary complexity (no Redux needed)
Handled loading, error, and empty states properly