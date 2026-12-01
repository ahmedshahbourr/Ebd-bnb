EBD-BNB — Lab 5, Part 1 and Part 2

Project structure follows the two GIU Lab 5 manuals:
- db.js: MongoDB connection
- models/Listing.js: schema, model, and five database functions
- controllers/listingController.js: five request controllers
- routes/listingRoutes.js: listings API routes
- server.js: middleware, root route, route mounting, and server start

SETUP
1. Put your Atlas credentials file in this folder and rename it exactly to .env.
   It must contain the MONGODB_URI supplied by MongoDB Atlas.
2. Open this folder in VS Code / your terminal.
3. Run: npm install
4. Run: npm run dev
5. The terminal should show:
   Connecting to MongoDB...
   Connected to MongoDB
   Server running on http://localhost:3000

TEST
GET    http://localhost:3000/api/listings
POST   http://localhost:3000/api/listings
       JSON body: {"title":"Lake View Penthouse","pricePerNight":400}
GET    http://localhost:3000/api/listings/<real-id>
PUT    http://localhost:3000/api/listings/<real-id>
       JSON body: {"title":"Lake View Penthouse","pricePerNight":450}
DELETE http://localhost:3000/api/listings/<real-id>

The API stores data in MongoDB Atlas. It will initially return [] if the database
has no listings yet. Create listings with POST to populate it.

SECURITY
The real .env is intentionally not included in the ZIP. Copy your own Atlas
credentials file into this folder as .env. The .gitignore rule *.env keeps it
out of Git commits. Never push your database password to GitHub.
