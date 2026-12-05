# Express Student Registration App
## Run locally
    npm install
    npm start        # http://localhost:3000
## Routes
GET / , /about , /greet/:name?lang=hi , /crash
GET/POST /students/register ; GET /students ; POST /students/:id/delete
REST: GET/POST /api/students ; GET/DELETE /api/students/:id
## Deploy on Render
1. Push to GitHub. 2. Render > New > Web Service > select repo.
3. Build: `npm install`  Start: `npm start`  4. Deploy.
