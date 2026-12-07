# PawBoard — Smart Digital Information Board for Animal Shelters

PawBoard is a web-based animal shelter management system developed using Next.js, React and Tailwind CSS. It helps shelter administrators and volunteers manage animal records, adoption information and daily care activities through a centralized digital platform.

The application includes CRUD operations, REST API integration, React Context API, MongoDB database connectivity and a Gemini-powered AI care assistant.

## Features

- Dashboard displaying total, available, under-treatment and adopted animal counts.
- Animal management with create, read, update and delete operations.
- Search and filter animal records.
- Adoption board displaying animals available for adoption.
- Daily care board with feeding schedules and medical notes.
- Gemini AI assistant for generating animal care checklists and summaries.
- Responsive interface for desktop and mobile devices.
- REST API routes with loading and error handling.
- MongoDB integration for persistent data storage.
- Temporary in-memory demo data when MongoDB is not configured.

## Technologies Used

- **Frontend:** React, Next.js, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB Atlas, Mongoose
- **AI Integration:** Google Gemini API
- **Programming Language:** JavaScript
- **Version Control:** Git and GitHub

## Requirements

- Node.js 18.18 or later (Node.js 20 LTS recommended)
- npm
- Internet connection
- MongoDB Atlas account (optional)
- Google Gemini API key (optional)

## Run the Project

Follow these steps to set up and run PawBoard locally.

1. Clone the GitHub repository:

   ```bash
   git clone https://github.com/namratais25-crypto/PawBoard.git
   ```

2. Navigate to the project directory:

   ```bash
   cd PawBoard
   ```

3. Open the project in Visual Studio Code:

   ```bash
   code .
   ```

4. Install the required dependencies:

   ```bash
   npm install
   ```

5. Create a `.env.local` file in the project root. Refer to `.env.example` for the required environment variable names. Add your own credentials if you want to enable MongoDB and Gemini features.

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open your browser and visit:

   http://localhost:3000

**Note:** Node.js and npm must be installed before running the project. MongoDB and Gemini API credentials are optional for the local demonstration, but required for their respective features.

## Enable MongoDB

1. Create a free MongoDB Atlas account and cluster.
2. Create a database user and configure Network Access.
3. Copy the MongoDB connection string.
4. Add the following variable to `.env.local`:

   ```env
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/animal_shelter?retryWrites=true&w=majority
   ```

5. Replace the placeholders with your actual MongoDB credentials.
6. Restart the development server.

Animal records will be stored persistently when the database connection is configured correctly.

## Enable Gemini AI Assistant

1. Generate an API key from Google AI Studio:

   https://aistudio.google.com/apikey

2. Add the following variable to `.env.local`:

   ```env
   GEMINI_API_KEY=YOUR_GEMINI_API_KEY
   ```

3. Restart the development server.
4. Navigate to the AI Assistant page and submit a request.

The API key is accessed only through the server-side API route. Never expose it through a `NEXT_PUBLIC_` variable or commit it to GitHub.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/animals` | Retrieve all animal records |
| POST | `/api/animals` | Create a new animal record |
| PUT | `/api/animals/:id` | Update an existing animal record |
| DELETE | `/api/animals/:id` | Delete an animal record |
| POST | `/api/ai` | Generate an AI care suggestion |

## Project Structure

```text
PawBoard/
├── app/
│   ├── api/
│   │   ├── animals/
│   │   │   ├── route.js
│   │   │   └── [id]/route.js
│   │   └── ai/
│   │       └── route.js
│   ├── adoption/
│   │   └── page.js
│   ├── ai-assistant/
│   │   └── page.js
│   ├── animals/
│   │   └── page.js
│   ├── care/
│   │   └── page.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
├── context/
├── lib/
├── models/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Milestone 2 Concepts Demonstrated

- React functional components and JSX
- Props and props destructuring
- Reusable component architecture
- Conditional and dynamic rendering
- Next.js App Router navigation
- React Hooks: `useState`, `useEffect`, `useMemo` and `useCallback`
- Event handling and controlled forms
- Form validation
- Arrays and objects in state management
- React Context API: `createContext`, Provider and `useContext`
- Tailwind CSS, Flexbox and CSS Grid
- Responsive web design
- Fetch API and REST API integration
- Loading states and error handling
- CRUD operations
- MongoDB integration using Mongoose
- Gemini AI integration through a server-side API route
- Environment variables for secure configuration

## Important Notes

- Without MongoDB, the application uses temporary in-memory demo data. This data resets when the server restarts.
- For deployment, configure `MONGODB_URI` and `GEMINI_API_KEY` in the hosting provider's environment variables.
- The AI assistant provides general informational support and does not diagnose animals or prescribe medication. Medical decisions should be made by a qualified veterinarian.
- This project is developed for academic demonstration. Authentication and role-based access control should be added before using it with real shelter or adopter information.

## GitHub Repository

https://github.com/namratais25-crypto/PawBoard