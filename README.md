# CampusConnect — College Event Management System

A responsive front-end college event portal built with HTML, CSS and vanilla JavaScript. Students can explore campus events, filter and search the event list, register using a form, and view or cancel their registrations.

## Features
- Responsive landing page and navigation
- Event cards with date, time, venue, category and description
- Category filters and live keyword search
- Registration form with browser validation
- My Registrations section
- Cancel registration
- Browser `localStorage` persistence
- No framework or build step required

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Browse events and register. Your registrations are saved in that browser's local storage.

For the best development experience, use the VS Code Live Server extension.

## Project structure
```text
collage-event-management-system/
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
└── .gitignore
```

## Technologies
- HTML5
- CSS3 (responsive layout and media queries)
- JavaScript (DOM, events and localStorage)

## Important note
This is an academic front-end prototype. Registration information is stored only in the visitor's browser using localStorage. It is not sent to a server, shared across devices, or suitable for handling real student personal data. Event listings are sample data maintained in `script.js`.

## Team
- Sumit
- Sidhant
- Dhruv

## Future improvements
- Backend API and database
- Student/admin authentication
- Admin dashboard to add and manage events
- Email confirmations and capacity management

## License
This project is available under the MIT License. See [LICENSE](LICENSE).
