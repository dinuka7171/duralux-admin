# Admin Dashboard (React + Tailwind)

Overview
- React + Vite admin dashboard with multi-page layout, routing, reusable components, light/dark theme, responsive design and a paginated table using mock data.
- Includes instructions to run with an in-app mock or optional json-server API.

Quick start
1. Clone / create project:
   - npm create vite@latest admin-dashboard -- --template react
   - cd admin-dashboard
   - npm install

2. Install deps:
   - npm install react-router-dom
   - npm install -D tailwindcss postcss autoprefixer
   - npx tailwindcss init -p

3. Add files (see repo files) and then:
   - npm run dev

Optional json-server API (bonus)
1. npm i -D json-server
2. Create `db.json` in project root (I provide sample).
3. Add script to package.json:
   "server": "json-server --watch db.json --port 4000"
4. Run: npm run server
   - API endpoints available at http://localhost:5175/users

Deploy
- Push to GitHub and connect to Vercel (select the repo, Vite is auto-detected). Build command `npm run build` and output directory `dist`.

What’s included
- Routing: /, /users, /products, /settings
- Components: Sidebar, Topbar, DataTable (paginated)
- Theme: global light/dark with button toggle (saved to localStorage)
- Responsive layout and example page content
- Mock data located at src/data/users.js (or use json-server)

Suggested Git commits
- feat: setup vite + tailwind
- feat: add layout (sidebar/topbar) and routing
- feat: add paginated DataTable and mock API
- feat: add theme toggle (light/dark)
- docs: add README and deployment notes

Deadline checklist
- [ ] GitHub repo public
- [ ] README with setup steps (this file)
- [ ] Meaningful commits
- [ ] Responsive checks (mobile/tablet/desktop)
- [ ] Optional: live demo link (Vercel) and/or json-server running

If you want, provide the UI screenshot(s) now — I’ll refine styles, spacing and colors to match them precisely.