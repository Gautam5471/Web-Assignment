📚 Library Management System
📖 Project Overview

The Library Management System is a web-based application that helps manage library books efficiently. It allows users to add, update, delete, search, and view books stored in the library database.

This project is designed to simplify library operations and provide an easy way to maintain book records.

🎯 Objectives
Manage library books digitally.
Reduce manual record keeping.
Provide quick book searching.
Maintain accurate book inventory.
🛠 Features


1. Add Book

Allows users to add a new book to the library.

Required Details:

Book Name
Author
Category
Price
Quantity


2. Update Book

Allows modification of existing book information.

Users can update:

Book Name
Author
Category
Price
Quantity


3. Delete Book

Removes a book record from the library database.

4. View All Books

Displays all books available in the library in a structured table format.

Information shown:

Book Name
Author
Category
Price
Quantity


5. Search Book

Users can search for books by:

Book Name
Author Name
Category

If the book exists, its details are displayed.

If the book does not exist, the system displays:

Book Not Found
📋 Book Information Fields
Field	Description
Book Name	Name of the book
Author	Author of the book
Category	Genre or category of the book
Price	Cost of the book
Quantity	Number of available copies
🖥 Technologies Used
Frontend
HTML
CSS
JavaScript
Backend
Node.js
Express.js
Database
MongoDB
📂 Project Structure
Library-Management-System/
│
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── views/
│
├── models/
│   └── Book.js
│
├── routes/
│   └── books.js
│
├── app.js
├── package.json
└── README.md
🚀 Installation Steps

1. Clone Repository
git clone https://github.com/your-username/library-management-system.git
2. Move into Project Folder
cd library-management-system
3. Install Dependencies
npm install
4. Start Server
npm start
5. Open Browser
http://localhost:3000
📸 System Workflow
User opens application.
User adds book information.
Data is stored in database.
User can:
View Books
Search Books
Update Books
Delete Books
Updated records are reflected immediately.
🔍 Search Functionality
Example

Search Input:

Harry Potter

Output:

Book Name : Harry Potter
Author    : J.K. Rowling
Category  : Fantasy
Price     : ₹499
Quantity  : 10

If not found:

Book Not Found




👨‍💻 Developed By

Gautam Kumar

Library Management System Project
