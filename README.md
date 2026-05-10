# Traveloop - Personalized Travel Planning Made Easy ✈️

Traveloop is an AI-powered, full-stack travel planner application designed to optimize the trip-building experience. From discovering activities and managing daily itineraries, to tracking expenses, making bookings, and connecting with a global community.

## 🚀 Features
* **Traveloop AI Engine**: An intelligent query bar that simulates auto-generating travel itineraries and filtering optimal activities based on natural language inputs.
* **Smart Itinerary Builder**: Quickly organize trips day-by-day or use the "AI Auto-Fill" to instantly populate a mock itinerary.
* **AI Bookings & Deals**: Search for Flights, Hotels, and Cabs with simulated AI algorithms highlighting the best deals.
* **Community Hub**: Share experiences, sort by reviews, and find trending global spots.
* **Packing Checklist**: A dynamically categorized interactive checklist system.
* **Journal Notes**: Log memories, check-in details, and daily trip notes.
* **Expenses & Billing**: Track budget vs. spent analytics with a custom animated conic-gradient Pie Chart.
* **Admin Dashboard**: View user metrics, platform trends, and manage active/banned users.

## 🛠 Tech Stack
* **Frontend:** Angular 18 (TypeScript, HTML, custom pure CSS animations and Glassmorphism design)
* **Backend:** Node.js, Express.js
* **Database:** SQLite (Relational structure)

---

## 💻 How to Run the Application (Mentor Guide)

To run this application locally, you will need to start both the Backend server and the Frontend Angular development server in two separate terminal windows.

### Step 1: Start the Backend Server
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd traveloop/backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Start the Node.js server:
   ```bash
   node index.js
   ```
*You should see a message saying "Server is running on port 5000" and "Connected to the SQLite database."*

### Step 2: Start the Frontend Application
1. Open a **new, second terminal window** and navigate to the frontend folder:
   ```bash
   cd traveloop/frontend
   ```
2. Install the Angular dependencies:
   ```bash
   npm install
   ```
3. Start the Angular Development Server:
   ```bash
   npx ng serve
   ```
4. Once compiled successfully, open your web browser and go to: **`http://localhost:4200`**

---

*Note for Hackathon Evaluators: The SQLite database initializes automatically upon starting the backend. If you wish to wipe the database, simply delete `traveloop.db` inside the backend folder and restart the server.*
