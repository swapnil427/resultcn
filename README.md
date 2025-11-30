# VIT Student Result Management System

A full-stack web application for managing VIT student semester results using React, Spring Boot, and MongoDB.

## Prerequisites (Windows)

Install the following software on your Windows system:

### 1. Java JDK 17+
- Download from: https://www.oracle.com/java/technologies/downloads/#java17
- Run the installer and follow instructions
- Add to PATH:
  1. Open "Environment Variables" (Search in Start Menu)
  2. Under "System Variables", find `Path` → Edit → Add: `C:\Program Files\Java\jdk-17\bin`
  3. Create new variable `JAVA_HOME` = `C:\Program Files\Java\jdk-17`
- Verify: Open Command Prompt and run `java -version`

### 2. Maven
- Download from: https://maven.apache.org/download.cgi (Binary zip archive)
- Extract to `C:\Program Files\Apache\maven`
- Add to PATH:
  1. Open "Environment Variables"
  2. Under "System Variables", find `Path` → Edit → Add: `C:\Program Files\Apache\maven\bin`
  3. Create new variable `MAVEN_HOME` = `C:\Program Files\Apache\maven`
- Verify: Open Command Prompt and run `mvn -version`

### 3. Node.js & npm
- Download from: https://nodejs.org/ (LTS version - Windows Installer .msi)
- Run the installer (npm is included)
- Verify: Open Command Prompt and run:
  ```cmd
  node -v
  npm -v
  ```

### 4. MongoDB
- Download from: https://www.mongodb.com/try/download/community (Windows MSI)
- Run the installer
- Choose "Complete" installation
- Check "Install MongoDB as a Service" (recommended)
- MongoDB Compass (GUI) will also be installed
- Verify: Open Command Prompt and run `mongosh`

---

## Project Structure

```
assignment2cn/
├── backend/                 # Spring Boot Backend
│   ├── src/
│   │   └── main/
│   │       ├── java/com/vit/
│   │       │   ├── ResultManagementApplication.java
│   │       │   ├── controller/ResultController.java
│   │       │   ├── model/StudentResult.java
│   │       │   ├── model/SubjectMarks.java
│   │       │   └── repository/StudentResultRepository.java
│   │       └── resources/application.properties
│   └── pom.xml
├── vitresult/               # React Frontend
│   ├── src/
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
└── README.md
```

---

## Step-by-Step Setup (Windows)

### Step 1: Start MongoDB

If installed as a service, MongoDB starts automatically. Otherwise:

```cmd
# Open Command Prompt as Administrator
net start MongoDB
```

Or manually start:
```cmd
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"
```

Verify MongoDB is running:
```cmd
mongosh
# Should connect to MongoDB shell
# Type 'exit' to close
```

---

### Step 2: Setup and Run Backend (Spring Boot)

Open Command Prompt (Terminal 1):

```cmd
# Navigate to backend folder
cd C:\path\to\assignment2cn\backend

# Build and run the application
mvn spring-boot:run
```

Wait until you see:
```
Started ResultManagementApplication in X seconds
```

Backend will run on: **http://localhost:8080**

**Keep this terminal open!**

---

### Step 3: Setup and Run Frontend (React)

Open another Command Prompt (Terminal 2):

```cmd
# Navigate to frontend folder
cd C:\path\to\assignment2cn\vitresult

# Install dependencies (first time only)
npm install

# Start the development server
npm start
```

Frontend will run on: **http://localhost:3000**

The browser will automatically open.

**Keep this terminal open!**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/results | Get all student results |
| GET | /api/results/{regNo} | Get result by registration number |
| POST | /api/results | Add new student result |
| PUT | /api/results/{id} | Update student result |
| DELETE | /api/results/{id} | Delete student result |

---

## Features

- ✅ Add student results with 4 subjects
- ✅ MSE (30%) and ESE (70%) marks entry
- ✅ Automatic SGPA and percentage calculation
- ✅ Grade calculation (S, A, B, C, D, E, F)
- ✅ View all student results
- ✅ Search student by registration number
- ✅ Delete student results
- ✅ Responsive design for mobile/tablet

---

## Subjects Included

1. Computer Networks
2. Database Management Systems
3. Operating Systems
4. Software Engineering

---

## Grading System

| Percentage | Grade |
|------------|-------|
| 90-100 | S |
| 80-89 | A |
| 70-79 | B |
| 60-69 | C |
| 50-59 | D |
| 40-49 | E |
| Below 40 | F |

---

## Troubleshooting (Windows)

### MongoDB Connection Error
```cmd
# Check if MongoDB service is running
sc query MongoDB

# Start MongoDB service
net start MongoDB
```

### Port Already in Use (8080)
```cmd
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

### Port Already in Use (3000)
```cmd
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F
```

### npm install fails
```cmd
# Clear npm cache and reinstall
rmdir /s /q node_modules
del package-lock.json
npm cache clean --force
npm install
```

### Maven build fails
```cmd
# Clean and rebuild
mvn clean install
mvn spring-boot:run
```

### Java not recognized
- Ensure JAVA_HOME is set correctly
- Restart Command Prompt after setting environment variables

### Maven not recognized
- Ensure MAVEN_HOME is set correctly
- Ensure Maven bin folder is in PATH
- Restart Command Prompt after setting environment variables

---

## Quick Start Commands (Windows)

```cmd
:: Terminal 1 - Start MongoDB (if not running as service)
net start MongoDB

:: Terminal 2 - Start Backend
cd C:\path\to\assignment2cn\backend
mvn spring-boot:run

:: Terminal 3 - Start Frontend
cd C:\path\to\assignment2cn\vitresult
npm install
npm start
```

---

## Sample Data

**Registration Number:** 21BCE1001  
**Student Name:** John Doe  
**Semester:** Fall 2024  

| Subject | MSE (30) | ESE (70) |
|---------|----------|----------|
| Computer Networks | 25 | 60 |
| DBMS | 28 | 65 |
| Operating Systems | 22 | 55 |
| Software Engineering | 27 | 62 |

---

## Technologies Used

- **Frontend:** React 18, CSS3
- **Backend:** Spring Boot 3.2, Java 17
- **Database:** MongoDB
- **Build Tools:** Maven, npm

---

## Useful Links

- Java Download: https://www.oracle.com/java/technologies/downloads/
- Maven Download: https://maven.apache.org/download.cgi
- Node.js Download: https://nodejs.org/
- MongoDB Download: https://www.mongodb.com/try/download/community

---

## Author

VIT Student Result Management System - Assignment 2

---

## Push to GitHub (Windows)

### First Time Setup

1. **Install Git** (if not installed):
   - Download from: https://git-scm.com/download/win
   - Run installer with default options

2. **Create GitHub Repository**:
   - Go to https://github.com
   - Click "+" → "New repository"
   - Name: `vit-result-management`
   - Keep it Public or Private
   - Do NOT initialize with README
   - Click "Create repository"

3. **Configure Git** (one time only):
   ```cmd
   git config --global user.name "Your Name"
   git config --global user.email "your-email@example.com"
   ```

4. **Initialize and Push**:
   ```cmd
   cd C:\path\to\assignment2cn

   # Initialize git repository
   git init

   # Add all files
   git add .

   # Commit files
   git commit -m "Initial commit - VIT Result Management System"

   # Add remote repository (replace with your GitHub URL)
   git remote add origin https://github.com/YOUR_USERNAME/vit-result-management.git

   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

### For Future Updates

```cmd
cd C:\path\to\assignment2cn

# Check status
git status

# Add changes
git add .

# Commit with message
git commit -m "Your commit message"

# Push to GitHub
git push
```

### Create .gitignore File

Before pushing, create a `.gitignore` file to exclude unnecessary files:

```cmd
cd C:\path\to\assignment2cn
notepad .gitignore
```

Add these lines and save:
```
# Backend
backend/target/
*.class
*.jar
*.log

# Frontend
vitresult/node_modules/
vitresult/build/

# IDE
.idea/
*.iml
.vscode/

# OS
.DS_Store
Thumbs.db
```

Then commit the .gitignore:
```cmd
git add .gitignore
git commit -m "Add .gitignore"
git push
```
