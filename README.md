# PawBoard — Smart Digital Information Board for Animal Shelters

A Next.js + React + Tailwind CSS project for managing animal shelter information. It includes CRUD operations, REST API routes, React Context API, MongoDB integration and an optional Gemini-powered AI care assistant.

## Features

- Dashboard with total, available, under-treatment and adopted animal counts
- Animal records: create, read, update, delete, search and filter
- Adoption board showing animals marked as Available
- Daily care board with feeding schedules and medical notes
- Gemini AI assistant for generating care checklists and summaries
- Responsive layout for desktop and mobile
- REST API routes with loading and error handling
- MongoDB persistence when configured; temporary in-memory demo data otherwise

## Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm
- Internet connection for installing packages
- Optional: MongoDB Atlas connection string
- Optional: Gemini API key

## Run the project

1. Extract the ZIP file.
2. Open the extracted `animal-shelter-smart-board` folder in VS Code.
3. Open Terminal inside that folder.
4. Check Node and npm:

   ```bash
   node -v
   npm -v
   ```

5. Install dependencies:

   ```bash
   npm install
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open **http://localhost:3000** in your browser.

The project includes sample animal records. Without MongoDB it uses temporary in-memory demo storage so you can run and test the CRUD features immediately. This demo data resets when the server restarts.

## Enable MongoDB (recommended)

1. Create a free MongoDB Atlas cluster.
2. Create a database user and allow your development IP address in Network Access.
3. Copy the MongoDB connection string.
4. In the project root, create a file named `.env.local`.
5. Add:

   ```env
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/animal_shelter?retryWrites=true&w=majority
   ```

6. Replace the placeholders with your actual details. Do not include `.env.local` in GitHub.
7. Stop and restart the server (`Ctrl + C`, then `npm run dev`).

Animal records will now be stored in MongoDB.

## Enable Gemini AI

1. Generate an API key from Google AI Studio: https://aistudio.google.com/app/apikey
2. Add it to `.env.local`:

   ```env
   GEMINI_API_KEY=YOUR_GEMINI_API_KEY
   ```

3. Restart the development server.
4. Open **AI Assistant** in PawBoard and submit a request.

The key is used only in the server-side API route. Never put it in a variable beginning with `NEXT_PUBLIC_` or commit it to GitHub.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/animals` | Get all animal records |
| POST | `/api/animals` | Create an animal record |
| PUT | `/api/animals/:id` | Update an animal record |
| DELETE | `/api/animals/:id` | Delete an animal record |
| POST | `/api/ai` | Generate an AI care suggestion |

## Project structure

```text
animal-shelter-smart-board/
├── app/
│   ├── api/
│   │   ├── animals/
│   │   │   ├── route.js
│   │   │   └── [id]/route.js
│   │   └── ai/route.js
│   ├── adoption/page.js
│   ├── ai-assistant/page.js
│   ├── animals/page.js
│   ├── care/page.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
├── context/
├── lib/
├── models/
├── .env.example
├── package.json
└── README.md
```

## Milestone 2 concepts demonstrated

- React functional components and JSX
- Props and props destructuring
- Reusable components
- Conditional rendering and dynamic list rendering
- Next.js App Router navigation
- `useState`, `useEffect`, `useMemo`, `useCallback`
- Event handling and controlled forms
- Form validation
- Arrays and objects in state
- `createContext`, Context Provider and `useContext`
- Tailwind CSS, Flexbox and Grid responsive layouts
- Fetch API, REST endpoints, loading and error handling
- CRUD operations
- MongoDB with Mongoose
- Gemini AI integration through a server-side API route
- Environment variables for credentials

## Important notes

- The no-database fallback is for local demonstration only. In-memory data is not permanent and is not suitable for production deployment.
- For a deployed application, configure `MONGODB_URI` and `GEMINI_API_KEY` in the hosting provider's environment variables.
- The AI assistant provides general informational support only. It does not diagnose animals or prescribe treatment. Medical decisions must be made by a qualified veterinarian.
- This is a student project starter. Add authentication and role-based access before using it with real shelter or adopter data.
