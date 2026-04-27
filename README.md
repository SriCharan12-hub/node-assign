# School Management API

This is a Node.js backend using Express.js and MySQL for a School Management system.

## Requirements
- Node.js installed
- MySQL Server running

## Setup Instructions

1. **Database Setup**
   - Open your MySQL client.
   - Run the provided `init.sql` script to create the `schools` table. You might want to create a database first (e.g., `school_db`) and use it before running the script.
   ```sql
   CREATE DATABASE IF NOT EXISTS school_db;
   USE school_db;
   -- Then run the contents of init.sql
   ```

2. **Environment Variables**
   - The `.env` file is already created. Update it with your actual MySQL credentials:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=school_db
   ```

3. **Install Dependencies**
   - If not already done, run:
   ```bash
   npm install
   ```

4. **Run the Server**
   ```bash
   node server.js
   ```
   The server will start on `http://localhost:3000`.

## API Endpoints

### 1. Add School
- **URL**: `/api/addSchool`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "name": "Springfield Elementary",
    "address": "123 Main St",
    "latitude": 40.7128,
    "longitude": -74.0060
  }
  ```

### 2. List Schools
- **URL**: `/api/listSchools?latitude=40.7128&longitude=-74.0060`
- **Method**: `GET`
- **Description**: Returns all schools sorted by nearest proximity to the provided coordinates.
