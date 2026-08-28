🌱 EcoSwap — Reusable Item Exchange Platform

EcoSwap is a full-stack web application designed to help users list, discover, and manage reusable items for exchange. The project focuses on encouraging sustainable reuse by providing a simple platform for managing items that can be exchanged instead of discarded.

🎯 Project Overview

EcoSwap provides a backend API and web interface for managing reusable items. Users can add items, view available items, search for items, update item information, and remove items from the platform.

The application uses Node.js and Express.js for the backend, MongoDB with Mongoose for data management, and HTML, CSS, and JavaScript for the frontend.

✨ Features
➕ Add reusable items
📋 View all listed items
🔍 Search and filter items
✏️ Update item details
🗑️ Delete items
🏷️ Manage item categories and conditions
👤 Store owner information
🔄 Manage item availability and exchange preferences
🗄️ Store item data in MongoDB
🔌 REST API-based backend
🛠️ Technologies Used
Frontend
HTML5
CSS3
JavaScript
Backend
Node.js
Express.js
Database
MongoDB
Mongoose
Development Tools
VS Code
Git
GitHub
Postman
📁 Project Structure
EcoSwap/
│
├── models/
│   └── item.js
│
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── routes/
│   └── itemRoutes.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── queries
└── server.js
🔄 Application Workflow
User
  ↓
Web Interface
  ↓
Express.js REST API
  ↓
Mongoose
  ↓
MongoDB
  ↓
Item Data
📌 Item Information

Each item can contain information such as:

Item name
Category
Condition
Owner
Availability status
Exchange preference
🔌 API Operations

The application supports CRUD operations for items:

Operation	Purpose
Create	Add a new item
Read	View listed items
Search	Find items using available information
Update	Modify item details
Delete	Remove an item
⚙️ Installation & Setup
1. Clone the repository
git clone https://github.com/shreyavachhani518/EcoSwap.git
2. Navigate to the project
cd EcoSwap
3. Install dependencies
npm install
4. Configure environment variables

Create a .env file in the project root and add your MongoDB connection details.

MONGODB_URI=your_mongodb_connection_string

Do not upload your .env file to GitHub.

5. Start the application
node server.js

Open the local URL shown by the server in your browser.

🚀 Future Improvements
User authentication and authorization
User profiles
Item images and image upload
Direct user-to-user exchange requests
Item recommendations
Advanced search and filtering
Notifications
Responsive mobile interface
👩‍💻 Author

Shreya Vachhani

BCA — Artificial Intelligence & Machine Learning
GLS University, Ahmedabad

🔗 GitHub: https://github.com/shreyavachhani518

⭐ If you find this project interesting, feel free to explore the repository.