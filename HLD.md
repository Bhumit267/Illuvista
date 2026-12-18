# IlluVista high-level design

## Components
- **Web application** — Next.js App Router and React in [src/app](src/app), with TypeScript and Tailwind CSS. Public, authentication and role-specific pages share one application.
- **Route handlers** — Next.js server handlers under [src/app/api](src/app/api) return JSON for catalog, authentication and order flows.
- **Session and access** — [Middleware](src/middleware.ts) reads the session cookie, verifies the token and redirects visitors based on the requested page and account role. The order API independently requires a session.
- **Persistence** — MongoDB and Mongoose store artwork and order records. Artwork references an artist, and orders reference the buyer, artwork and artist.

## Data flow
The catalog request can carry a category filter to the artwork handler. The handler queries MongoDB and returns artwork data with the artist name. Signed-in order requests resolve the buyer from the server-side session. The order history query uses that buyer identity.

## Configuration
Configure the MongoDB URI and JWT signing secret in the deployment environment. Treat route-level UI access and API-level authorization as separate checks when reviewing a flow.
