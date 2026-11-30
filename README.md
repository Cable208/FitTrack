
# FitTrack

### INFR3120U — Web and Script Programming
### Ontario Tech University

## Project Overview

FitTrack is a web-based workout tracking application designed to
help users record, organize, and monitor their strength training
activities.

The application provides a centralized workout directory where
users can manage their exercises, muscle groups, sets, repetitions,
weights, workout dates, and training notes.

FitTrack aims to promote consistency, organization, and accountability
through a simple, responsive, and fitness-oriented interface.

## Project Objectives

- Develop a functional full-stack web application using ExpressJS.
- Implement database connectivity using MongoDB Atlas and Mongoose.
- Provide complete Create, Read, Update, and Delete functionality.
- Create a professional and responsive user interface.
- Protect database credentials using environment variables.
- Deploy the application and database on cloud platforms.
- Extend the application with Google and GitHub authentication.

## Current Features

- Public workout directory
- Create new workout records
- View existing workout records
- Edit workout information
- Delete workout records
- Delete confirmation prompt
- Muscle group selection
- Workout date tracking
- Responsive Bootstrap tables and forms
- Reusable navigation, header, and footer
- MongoDB Atlas database integration

## Planned Features

- Professional home and splash page
- Workout statistics dashboard
- Google account authentication
- GitHub account authentication
- Restricted CRUD access for unauthenticated users
- User login and logout
- Cloud deployment through Render

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| ExpressJS | Web application framework |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling and operations |
| EJS | Dynamic HTML templates |
| Bootstrap | Responsive interface components |
| Bootswatch Darkly | Website styling foundation |
| CSS | Custom website styling |
| JavaScript | Application functionality |
| dotenv | Environment variable management |
| Git | Version control |
| GitHub | Source code repository |
| Render | Planned cloud hosting platform |

## Workout Data Structure

Each workout record contains the following information:

| Field | Data Type |
|---|---|
| Exercise Name | String |
| Muscle Group | String |
| Sets | Number |
| Repetitions | Number |
| Weight (lbs) | Number |
| Workout Date | Date |
| Notes | String |

## CRUD Operations

| Operation | HTTP Method | Route |
|---|---|---|
| Read Workouts | GET | /workouts |
| Display Add Form | GET | /workouts/add |
| Create Workout | POST | /workouts/add |
| Display Edit Form | GET | /workouts/edit/:id |
| Update Workout | POST | /workouts/edit/:id |
| Delete Workout | POST | /workouts/delete/:id |

Workout records are stored in MongoDB Atlas and dynamically
retrieved using Mongoose.

A confirmation prompt is displayed before a workout record
is deleted.

## Design and Customization

FitTrack uses a dark, fitness-inspired visual identity designed
to provide a modern and professional user experience.

The design combines the Bootswatch Darkly theme with custom CSS
to distinguish the application from the in-class Book application.

### Colour Palette

| Colour | HEX Code | Purpose |
|---|---|---|
| Dark Charcoal | #121212 | Main background |
| Lime Green | #C4F65D | Branding and primary actions |
| Light Green | #A9D94A | Button hover effects |
| White | #FFFFFF | Text and contrast |
| Dark Grey | #333333 | Borders and visual separation |

Custom styling is maintained in public/css/style.css.

## Installation and Configuration

### 1. Clone the Repository

```bash
git clone https://github.com/Cable208/FitTrack.git
cd FitTrack
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a .env file in the root project directory.

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with a valid MongoDB Atlas connection
string.

### 4. Start the Application

```bash
npm start
```

### 5. Access the Application

Home page:

http://localhost:3000

Workout directory:

http://localhost:3000/workouts

## Security and Environment Variables

Database credentials are stored separately from the application
source code using a .env file.

The .gitignore file excludes sensitive environment files and
installed dependencies from the public GitHub repository.

Server-side input validation and authentication will be
completed before final deployment.

## Assignment 4 — Authentication Extension

FitTrack will be extended to support authentication using
Google and GitHub accounts.

Unauthenticated users will be permitted to view workout
records only.

Authenticated users will be permitted to create, view,
update, and delete workout records.

Authentication restrictions will be enforced through
server-side middleware.

## Code and Resource References

### INFR3120U Class Project

The in-class Book application provided the foundation for:

- ExpressJS application structure
- Server configuration
- Mongoose model structure
- Express router structure
- Database retrieval using Mongoose
- EJS listing templates
- Reusable header, navigation, and footer components

These components were adapted to support FitTrack's workout
tracking functionality.

### Design and Styling References

- Bootstrap:
  https://getbootstrap.com/

- Bootswatch Darkly Theme:
  https://bootswatch.com/darkly/

The Bootswatch Darkly stylesheet is used as the application's
styling foundation. Additional custom CSS is used to establish
FitTrack's branding, colour palette, spacing, and layout.

### Technical Documentation

- Node.js: https://nodejs.org/
- ExpressJS: https://expressjs.com/
- MongoDB: https://www.mongodb.com/docs/
- Mongoose: https://mongoosejs.com/docs/
- EJS: https://ejs.co/
- MDN Web Docs: https://developer.mozilla.org/
- Render: https://render.com/docs

These resources are relevant technical references for the
development and deployment of the application.

### Development Assistance

ChatGPT provided development guidance, code adaptation examples,
CRUD implementation examples, styling suggestions, and
troubleshooting assistance.

## Deployment Status

Currently under development and tested locally.

Database hosting: MongoDB Atlas

Application hosting: Render (planned)

## License

The project was developed for educational purposes as part of
INFR3120U — Web and Script Programming at Ontario Tech University.

Third-party libraries and stylesheets remain subject to their
respective licenses.
    