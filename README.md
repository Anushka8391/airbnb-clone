# Airbnb Clone (Wanderlust)

A property listing web app built with Express, EJS and MongoDB.

This is a **course project**: it follows the "Wanderlust" project taught in
[Apna College](https://www.apnacollege.in/)'s web development course. The design
and architecture come from that course.

## Features

- Sign up, log in and log out (Passport local strategy)
- Create, edit and delete listings; only the owner can change a listing
- Image upload to Cloudinary
- Location geocoding and map (Mapbox)
- Reviews with ratings; only the author can delete a review
- Search listings by location or country

## Tech stack

Node.js, Express 5, EJS, Bootstrap, MongoDB, Mongoose, Passport, Joi,
Cloudinary, Mapbox

## Run locally

```bash
npm install
cp .env.example .env   # then fill in the values
npm start
```

## Tests

```bash
npm test
```

The tests cover the session cookie, listing search escaping and error handling.
They do not need a database or third-party accounts.

## Project structure

`models/` schemas, `routes/` routing, `controllers/` request handling,
`views/` EJS templates, `public/` static files.

## Known limitations

- Sessions are stored in memory, so they are lost on restart and are not shared
  between server instances (for example on serverless hosting).
- There are no CSRF tokens; the session cookie is `SameSite=Lax`.
- `multer-storage-cloudinary` requires Cloudinary SDK v1, which has an open
  security advisory.

## Credits

Course material: Apna College. Vercel deployment configuration:
Piyush Kumar Das.
