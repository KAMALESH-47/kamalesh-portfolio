# Kamalesh S — Full-Stack Personal Portfolio

An Apple-inspired, high-fidelity personal portfolio website showcasing projects, skills, education, and credentials of **Kamalesh S** (Java Full Stack Developer, B.Tech IT Student, and AI Web Developer).

Built as a full-stack Node.js & Express.js application, featuring dynamic project loading, contact form tracking, and evolutionary fallback mechanisms.

---

## 💻 Tech Stack

- **Frontend**: Premium Apple-inspired user interface built using vanilla HTML5, CSS3, and JavaScript. Features glassmorphism, responsive Bento grid layouts, custom interactive scrolling, canvas particle backgrounds, and subtle 3D hover effects.
- **Backend**: Node.js & Express.js REST API serving database resources and frontend pages.
- **Database**: MongoDB Atlas (Cloud database) utilizing Mongoose schemas for structured collections.
- **Tools**: Eclipse IDE, Visual Studio Code, Git, GitHub.
- **Domain**: AI/ML, Data Science, Web Development.

---

## 🛠️ Features

1. **Bento Grid Layout**: Apple-style showcase of Skills, Education, Certifications, and projects.
2. **Dynamic Content Fetching**: Project cards are served dynamically via the backend API.
3. **Graceful Fallback Mode**: If MongoDB is not connected or configured, the server automatically senses the connection state and serves fallback static project data so the site remains fully operational.
4. **Contact Form Intake**: Form entries are captured via a POST endpoint. Validated and saved directly to MongoDB Atlas if connected, otherwise logged securely to the server terminal.
5. **Aesthetics & Performance**: Dark/Light mode, particle canvas waves, and smooth micro-animations.

---

## 🚀 Setup & Installation (Local Development)

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v16.x or newer).

### 2. Install Dependencies
Clone the repository and install the npm packages in the project directory:
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory (you can copy `.env.example` as a starting point):
```bash
PORT=5002
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/portfolio
```
*Note: If you leave `MONGODB_URI` blank, the application will run in **Local Fallback Mode**, utilizing mock data for projects.*

### 4. Seed the Database
To load the initial projects into your MongoDB database, run the seed script:
```bash
npm run seed
```

### 5. Run the Server
Launch the development server with automatic reloading using nodemon:
```bash
npm run dev
```
Open your browser and navigate to **[http://localhost:5002](http://localhost:5002)**.

---

## 📡 API Endpoints

### Projects API
- **Endpoint**: `GET /api/projects`
- **Description**: Fetches projects array sorted by order sequence.
- **Fallback**: Automatically responds with mock projects array if database connection is offline.

### Contact API
- **Endpoint**: `POST /api/contact`
- **Payload**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Collaboration",
    "message": "Hi Kamalesh, I'd love to connect..."
  }
  ```
- **Description**: Stores submissions in the database if online, otherwise logs them to standard output.

---

## 🌐 Deployment Instructions

### Heroku Deployment (Recommended)
1. Initialize a git repository and commit all files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Log in to Heroku CLI and create a new application:
   ```bash
   heroku login
   heroku create kamalesh-portfolio
   ```
3. Set your environment variables in Heroku config:
   ```bash
   heroku config:set MONGODB_URI=mongodb+srv://...
   ```
4. Deploy the application:
   ```bash
   git push heroku main
   ```

### Vercel Deployment
To deploy as Serverless functions on Vercel:
1. Create a `vercel.json` in the root:
   ```json
   {
     "version": 2,
     "builds": [
       { "src": "server.js", "use": "@vercel/node" }
     ],
     "routes": [
       { "src": "/api/(.*)", "dest": "server.js" },
       { "src": "/(.*)", "dest": "server.js" }
     ]
   }
   ```
2. Run the `vercel` CLI command and follow the prompts. Make sure to set `MONGODB_URI` in Vercel project settings.
