MERN CRUD Application

A simple and clean MERN CRUD Application.
Includes:
Create / Read / Update / Delete
Pagination
Limit selection (5, 10, 20)
Sorting (Title, Date)
Search Bar 🔍
Tailwind UI
Fully modular backend (Node + Express + MongoDB)

📁 Project Structure
project/
│── client/     # React Frontend
│── server/     # Node / Express Backend

🛠️ Tech Stack
Frontend

React + Vite

Tailwind CSS

Axios

Backend

Node.js

Express.js

MongoDB + Mongoose

⚙️ Backend Setup
1️⃣ Install packages
cd server
npm install

3️⃣ Start backend
npm run dev

🎨 Frontend Setup
1️⃣ Install packages
cd client
npm install

2️⃣ Start frontend
npm run dev

🔥 API Endpoints
Method	Endpoint	Description
POST	/api/items	Create item
GET	/api/items	Get items + pagination + sorting + limit + search
GET	/api/items/:id	Get one item
PUT	/api/items/:id	Update item
DELETE	/api/items/:id	Delete item
🔍 Search Feature (Frontend)


/items?search=keyword
