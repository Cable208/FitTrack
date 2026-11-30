
# FITTRACK.

### Train. Track. Transform.

A full-stack, cloud-hosted workout tracking application developed for INFR3120U — Web and Script Programming at Ontario Tech University.

## Live Application

- Website: https://fittrack-mmow.onrender.com
- GitHub Repository: https://github.com/Cable208/FitTrack

## Project Overview

FitTrack is a web-based fitness application designed to help users record, organize, and monitor their strength training activities.

The application provides an interactive workout directory, live training statistics, and secure authentication through Google and GitHub accounts.

FitTrack promotes consistency, organization, and accountability through a modern, responsive, fitness-oriented interface.

## Project Objectives

- Develop a full-stack application using Node.js and ExpressJS.
- Integrate MongoDB Atlas using Mongoose.
- Implement complete CRUD functionality.
- Develop a professional and responsive website.
- Implement Google and GitHub authentication.
- Restrict database modification to authenticated users.
- Protect sensitive credentials using environment variables.
- Deploy the application and database on cloud platforms.

## Features

### Assignment 3 — CRUD Application

- Create workout records.
- Read and display workout records.
- Update existing workout records.
- Delete workout records.
- Delete confirmation prompt.
- Public workout directory.
- Professional home and splash page.
- Reusable navigation, header, and footer.
- Responsive Bootstrap design.
- MongoDB Atlas integration.

### Assignment 4 — Authentication

- Google OAuth 2.0 authentication.
- GitHub OAuth authentication.
- Passport.js authentication management.
- MongoDB-backed session storage.
- Login and logout functionality.
- Server-side authentication middleware.
- Conditional navigation and workout management controls.
- Read-only access for unauthenticated visitors.

### Additional Features

- Live training statistics dashboard.
- Dynamic workout record count.
- Total sets calculation.
- Estimated training volume calculation.
- Exercise name search.
- Muscle group filtering.
- Custom fitness-inspired colour palette.
- Gym photography and hero section.
- Interactive card hover effects.

## User Access Permissions

| Operation | Guest | Authenticated User |
|---|---|---|
| View Home Page | Yes | Yes |
| View Workouts | Yes | Yes |
| Search Workouts | Yes | Yes |
| Filter Workouts | Yes | Yes |
| Create Workouts | No | Yes |
| Update Workouts | No | Yes |
| Delete Workouts | No | Yes |

FitTrack operates as a shared workout directory. Authenticated users can manage workout records, while unauthenticated visitors are restricted to viewing existing information.

Access restrictions are enforced through server-side middleware rather than relying solely on hidden interface buttons.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| ExpressJS | Web application framework |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling and operations |
| EJS | Dynamic page rendering |
| Bootstrap | Responsive interface components |
| Bootswatch Darkly | Website theme |
| Bootstrap Icons | Interface icons |
| CSS | Custom styling |
| JavaScript | Client-side functionality |
| Passport.js | Authentication management |
| Passport Google OAuth 2.0 | Google authentication |
| Passport GitHub2 | GitHub authentication |
| Express Session | Session management |
| Connect Mongo | Database-backed session storage |
| dotenv | Environment variable management |
| Git | Version control |
| GitHub | Source code hosting |
| Render | Cloud application hosting |

## Database Structure

### Workout Collection

| Field | Data Type |
|---|---|
| exerciseName | String |
| muscleGroup | String |
| sets | Number |
| reps | Number |
| weight | Number |
| workoutDate | Date |
| notes | String |

### User Collection

| Field | Data Type |
|---|---|
| provider | String |
| providerId | String |
| displayName | String |

Authentication is handled through Google and GitHub. FitTrack does not store users' account passwords.

## Application Routes

| Method | Route | Description |
|---|---|---|
| GET | / | Home page and dashboard |
| GET | /workouts | Public workout directory |
| GET | /workouts/add | Display add workout form |
| POST | /workouts/add | Create workout |
| GET | /workouts/edit/:id | Display edit workout form |
| POST | /workouts/edit/:id | Update workout |
| POST | /workouts/delete/:id | Delete workout |
| GET | /login | Login page |
| GET | /auth/google | Google authentication |
| GET | /auth/google/callback | Google callback |
| GET | /auth/github | GitHub authentication |
| GET | /auth/github/callback | GitHub callback |
| POST | /auth/logout | Logout |

Create, Update, and Delete routes require authentication.

## Training Dashboard

The home page dynamically retrieves workout information from MongoDB to calculate:

- Total workout records.
- Total sets performed.
- Estimated training volume in pounds.

Training volume is calculated using:

Training Volume = Sets × Repetitions × Weight

The total is calculated across all recorded exercises and automatically reflects changes to workout records.

## Website Design and Customization

FitTrack combines the Bootswatch Darkly theme with custom CSS to establish a modern, athletic visual identity.

The design is customized to distinguish FitTrack from the INFR3120U in-class Book application.

### Colour Palette

| Colour | HEX Code | Purpose |
|---|---|---|
| Dark Charcoal | #121212 | Main background |
| Lime Green | #C4F65D | Branding and primary actions |
| Light Green | #A9D94A | Button hover effects |
| Dark Grey | #222222 | Dashboard cards |
| Secondary Grey | #333333 | Borders and visual separation |
| White | #FFFFFF | Text and contrast |

### Design Elements

- Responsive Bootstrap navigation.
- Gym photography with a gradient overlay.
- Rounded statistics and feature cards.
- Customized primary action buttons.
- Responsive workout tables.
- Consistent typography and spacing.
- Dedicated authentication interface.

Custom styling is maintained in `public/css/style.css`.

## Project Structure

```text
FitTrack/
├── config/
│   ├── app.js
│   ├── db.js
│   └── passport.js
├── middleware/
│   └── auth.js
├── models/
│   ├── workout.js
│   └── user.js
├── routes/
│   ├── workouts.js
│   └── auth.js
├── public/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── gym.jpg
│   └── js/
│       └── workouts.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── main_nav.ejs
│   │   └── footer.ejs
│   ├── workouts/
│   │   ├── add.ejs
│   │   ├── edit.ejs
│   │   └── list.ejs
│   ├── index.ejs
│   └── login.ejs
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Local Installation

### Clone the repository

```bash
git clone https://github.com/Cable208/FitTrack.git
cd FitTrack
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the root project directory with the following variables:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
SESSION_SECRET=your_session_secret
BASE_URL=http://localhost:3000
```

Local OAuth credentials must be configured with the corresponding localhost callback URLs. Separate development OAuth applications may be required.

### Start the application

```bash
npm start
```

Access the application at:

http://localhost:3000

## Security

FitTrack implements the following security measures:

- Environment variables for sensitive credentials.
- Git exclusion of the `.env` file.
- Server-side authentication middleware.
- OAuth-based account authentication.
- MongoDB-backed session storage.
- HTTP-only session cookies.
- Secure session cookies in production.
- OAuth state verification.
- Delete confirmation before record removal.

Database credentials, OAuth client secrets, and session secrets are not included in the public source code.

## Cloud Deployment

FitTrack is deployed using Render and MongoDB Atlas.

| Component | Platform |
|---|---|
| Web Application | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |
| Google Authentication | Google Cloud |
| GitHub Authentication | GitHub OAuth Apps |

Production environment variables are configured through the Render dashboard.

### Production OAuth Callbacks

Google:

https://fittrack-mmow.onrender.com/auth/google/callback

GitHub:

https://fittrack-mmow.onrender.com/auth/github/callback

## Code and Resource References

### INFR3120U Class Project

The INFR3120U in-class Book application provided the foundation for the following components:

- ExpressJS application architecture.
- Server configuration.
- Express router structure.
- Mongoose database model structure.
- MongoDB collection retrieval.
- EJS table rendering.
- Reusable header, navigation, and footer templates.

The class project structure was adapted to support FitTrack's workout data model, functionality, and website design.

### Design and Styling Resources

**Bootstrap**

https://getbootstrap.com/

Used for responsive layouts, navigation, tables, forms, buttons, and interface components.

**Bootswatch Darkly Theme**

https://bootswatch.com/darkly/

Used as the application's primary stylesheet foundation. The theme is installed through npm and served locally through Express. Additional CSS customizes the colour palette, branding, dashboard cards, hero section, and responsive layout.

**Bootstrap Icons**

https://icons.getbootstrap.com/

Used for dashboard and authentication interface icons.

**Unsplash Photography**

Photographer: Eduardo Cano Photo Co.

https://unsplash.com/photos/7ltjONcH_mI

The gym photograph is used as the home page hero background.

Unsplash License:

https://unsplash.com/license

### Technical Documentation

The following resources provide technical references for the frameworks, libraries, and services used in FitTrack:

- Node.js: https://nodejs.org/docs/latest/api/
- ExpressJS: https://expressjs.com/
- MongoDB Atlas: https://www.mongodb.com/docs/atlas/
- Mongoose: https://mongoosejs.com/docs/
- Mongoose Validation: https://mongoosejs.com/docs/validation.html
- EJS: https://ejs.co/
- MDN Web Docs: https://developer.mozilla.org/
- Passport.js: https://www.passportjs.org/
- Passport Google OAuth 2.0: https://www.passportjs.org/packages/passport-google-oauth20/
- Passport GitHub2: https://www.passportjs.org/packages/passport-github2/
- Express Session: https://github.com/expressjs/session
- Connect Mongo: https://github.com/jdesboeufs/connect-mongo
- Google OAuth 2.0: https://developers.google.com/identity/protocols/oauth2
- GitHub OAuth Apps: https://docs.github.com/en/apps/oauth-apps
- Render: https://render.com/docs

## Academic Project

Course: INFR3120U — Web and Script Programming

Institution: Ontario Tech University

Academic Year: Fall 2026

Assignment 3: Full-Stack CRUD Application

Assignment 4: Google and GitHub Authentication

This project was developed for educational purposes. Third-party libraries, stylesheets, and photographs remain subject to their respective licenses.

---

**FITTRACK. — Train. Track. Transform.**

© 2026 FitTrack.
