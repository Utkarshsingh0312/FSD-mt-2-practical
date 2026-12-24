# Student Record Management API (FSD Workshop-1 MT-2 – Set A)

A simple, beginner-friendly RESTful CRUD API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** for managing student records.

**GitHub Repository:** https://github.com/Utkarshsingh0312/FSD-mt-2-practical

---

## Project Overview

This project implements a Student Management System backend with full CRUD (Create, Read, Update, Delete) operations stored in a MongoDB database (`studentDB`, collection `students`).

### Project Structure

```text
FSD-mt-2-practical/
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

### Student Schema

| Field | Type | Validation |
| --- | --- | --- |
| `name` | `String` | Required, cannot be empty |
| `age` | `Number` | Required, must be positive (`> 0`) |
| `course` | `String` | Required, cannot be empty |
| `branch` | `String` | Required, cannot be empty |

---

## Technology Stack

- **Runtime:** Node.js (CommonJS)
- **Web Framework:** Express.js
- **Database:** MongoDB (`mongodb://127.0.0.1:27017/studentDB`)
- **ODM:** Mongoose

---

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Utkarshsingh0312/FSD-mt-2-practical.git
   cd FSD-mt-2-practical
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

*(If setting up from scratch, run `npm init -y` followed by `npm install express mongoose`.)*

---

## MongoDB Setup

Make sure MongoDB Community Server is installed and running locally on the default port `27017`.

- **Connection URL:** `mongodb://127.0.0.1:27017/studentDB`
- **Database:** `studentDB`
- **Collection:** `students`

### Starting MongoDB on Windows

- **As a Windows Service (PowerShell as Administrator):**
  ```powershell
  net start MongoDB
  ```
- **Or manually via `mongod`:**
  ```powershell
  mongod --dbpath "C:\data\db"
  ```

---

## How to Run the Server

- **Start normally:**
  ```bash
  npm start
  ```

- **Start in watch mode (auto-restarts on file changes):**
  ```bash
  npm run dev
  ```

The server connects to MongoDB first and then listens on:
`http://localhost:3000`

---

## API Endpoints

| Method | Endpoint | Description | Success Status |
| --- | --- | --- | --- |
| `POST` | `/students` | Create a new student record | `201 Created` |
| `GET` | `/students` | Retrieve all student records | `200 OK` |
| `PUT` | `/students/:id` | Update a student record by ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student record by ID | `200 OK` |

---

## Sample JSON Request Bodies

### 1. Create a Student (`POST /students`)

```json
{
  "name": "Aarav Sharma",
  "age": 20,
  "course": "B.Tech",
  "branch": "CSE"
}
```

### 2. Update a Student (`PUT /students/:id`)

You can send one or more fields to update:

```json
{
  "age": 21,
  "branch": "AI & ML"
}
```

---

## Postman / Thunder Client Testing Guide

1. **POST `http://localhost:3000/students`**
   - Go to **Body** → **raw** → **JSON**.
   - Paste a student JSON object and click **Send**.
   - Expect `201 Created` with the created student document including its generated `_id`.
   - Repeat with 3 different students.

2. **GET `http://localhost:3000/students`**
   - Click **Send**.
   - Expect `200 OK` with an array of all stored students.

3. **PUT `http://localhost:3000/students/<valid_id>`**
   - Replace `<valid_id>` with an `_id` copied from the `POST` or `GET` response.
   - Send a JSON body with updated fields.
   - Expect `200 OK` with the updated student document.

4. **DELETE `http://localhost:3000/students/<valid_id>`**
   - Replace `<valid_id>` with an existing student's `_id`.
   - Expect `200 OK` with `{ "message": "Student deleted successfully", ... }`.

5. **Error Handling Tests**
   - **Invalid MongoDB ID** (e.g. `PUT /students/123abc` or `DELETE /students/123abc`) → Expect `400 Bad Request`.
   - **Valid-format but non-existing ID** (e.g. `PUT /students/65f0c1d2e3f4a5b6c7d8e9f0`) → Expect `404 Not Found`.
   - **Missing required fields** (e.g. `POST /students` with `{ "name": "Test" }`) → Expect `400 Bad Request` with validation details.

---

## HTTP Status Codes

| Status Code | Meaning | When It Is Returned |
| --- | --- | --- |
| `200 OK` | Success | `GET`, `PUT`, or `DELETE` completed successfully |
| `201 Created` | Created | New student saved via `POST /students` |
| `400 Bad Request` | Client Error | Missing/invalid fields, validation error, or invalid MongoDB ObjectId |
| `404 Not Found` | Not Found | Valid ObjectId format, but no student exists with that ID |
| `500 Internal Server Error` | Server Error | Unexpected database or server failure |

---

## API Testing Screenshots

Captured from live HTTP requests against `http://localhost:3000` backed by MongoDB (`studentDB.students`) using a local Python + Playwright HTTP API Client (Postman Desktop was not installed on the test machine).

| Screenshot | Endpoint / Scenario | HTTP Status |
| --- | --- | --- |
| [`01_POST_Create.png`](Screenshots/01_POST_Create.png) | `POST /students` — Create Demo Student | `201 Created` |
| [`02_GET_Read.png`](Screenshots/02_GET_Read.png) | `GET /students` — Retrieve all stored students | `200 OK` |
| [`03_PUT_Update.png`](Screenshots/03_PUT_Update.png) | `PUT /students/:id` — Update Demo Student (`age`, `branch`) | `200 OK` |
| [`04_DELETE_Delete.png`](Screenshots/04_DELETE_Delete.png) | `DELETE /students/:id` — Delete Demo Student | `200 OK` |
| [`05_Invalid_ID.png`](Screenshots/05_Invalid_ID.png) | `PUT` & `DELETE /students/invalid-id-123` — Malformed ObjectId | `400 Bad Request` |
| [`06_Not_Found.png`](Screenshots/06_Not_Found.png) | `PUT` & `DELETE /students/65f0c1d2e3f4a5b6c7d8e9f0` — Non-existing ID | `404 Not Found` |
| [`07_Validation_Error.png`](Screenshots/07_Validation_Error.png) | `POST /students` — Missing required fields | `400 Bad Request` |

---

## GitHub Repository

https://github.com/Utkarshsingh0312/FSD-mt-2-practical.git
