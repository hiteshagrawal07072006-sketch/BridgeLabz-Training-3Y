# React.js Practical Assignment

A beginner-friendly React project based on the supplied React.js notes. It demonstrates JSX, functional components, props, reusable components, state, controlled forms, React Router, Flux-style one-way data flow, and the role of build tools such as Babel.

## Requirements
- Node.js (LTS recommended)
- VS Code (or another code editor)

## Run in VS Code / Windows

1. Extract this ZIP.
2. Open the extracted `react_js_assignment` folder in VS Code.
3. Open the terminal (`Terminal > New Terminal`).
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

To create a production build, run `npm run build`.

## Practical sections

- **Home:** JSX overview and reusable `StudentCard` component receiving props.
- **Components & State:** JSX sample, reusable button, `useState` counter, and conditional rendering.
- **Forms:** controlled inputs, `onChange`, `onSubmit`, validation through required fields, and reset.
- **Flux:** task example demonstrating Action → Dispatcher → Store → View.

## Main folder structure

```text
react_js_assignment/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── fluxStore.js
    ├── styles.css
    ├── components/
    │   ├── ReusableButton.jsx
    │   ├── SectionTitle.jsx
    │   └── StudentCard.jsx
    └── pages/
        ├── Concepts.jsx
        ├── Forms.jsx
        ├── FluxDemo.jsx
        └── Home.jsx
```

## Notes about the supplied material

- This project uses Vite as the development/build tool. Vite transforms JSX during development/build, so a separate manual Babel configuration is not required for this project.
- React Router is installed and used for client-side navigation without full page reloads.
- The Flux example uses the `flux` Dispatcher package and a small store implementation to make the one-way flow visible.
- The notes mention Create React App as an installation option; this project uses Vite.

## Useful commands

```bash
npm install
npm run dev
npm run build
```
