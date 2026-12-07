# AJAX & Fetch API Practical Assignment

## Run the project
1. Extract the ZIP.
2. Open the folder in VS Code.
3. For the remote API examples, open `index.html` using Live Server (recommended) and keep an internet connection.
4. The XMLHttpRequest, Fetch, Axios and jQuery AJAX sections use the public JSONPlaceholder test API. POST/PUT/DELETE are simulated test operations; they do not permanently change a real database.

## Run the local JSON Server section
1. Install Node.js if it is not already installed.
2. Open the project folder in the VS Code terminal.
3. Run:
   ```bash
   npm install
   npm run start:server
   ```
4. JSON Server runs at `http://localhost:3000`.
5. Open `index.html` using Live Server and try the JSON Server CRUD section.

## Included topics
- AJAX concept and asynchronous request flow
- XMLHttpRequest: open, setRequestHeader, send, onload, onerror, timeout and readyState
- GET, POST, PUT and DELETE using XHR
- Fetch API using then/catch and async/await
- JSON response parsing and HTTP error checking with `response.ok`
- Axios requests and `response.data`
- jQuery `$.ajax()` with success and error callbacks
- Rendering API response data dynamically in HTML
- JSON Server setup with `db.json`
- Local REST API CRUD: GET, POST, PATCH and DELETE
- Basic 404 and network error handling

## Files
- `index.html` — assignment interface
- `style.css` — responsive styling
- `script.js` — AJAX, Fetch, Axios, jQuery and JSON Server code
- `db.json` — sample local database
- `package.json` — JSON Server setup
