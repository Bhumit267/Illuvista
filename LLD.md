# IlluVista low-level design

| Concept | Implementation evidence |
| --- | --- |
| Route-based frontend structure | [src/app](src/app) contains the App Router pages and API handlers. Public gallery, authentication and account areas have separate route responsibilities. |
| Session-aware routing | [src/middleware.ts](src/middleware.ts) checks the session for protected admin, dashboard, account, artist and buyer pages. It redirects users based on the account role. |
| Catalog integration | [Artwork route](src/app/api/artworks/route.ts) optionally filters by the `category` query parameter, loads the artist name and returns JSON. |
| Data modeling and validation | [Artwork model](src/models/Artwork.ts) defines required listing fields, a nonnegative price, listed/sold/hidden status values and indexes for category, artist, status and text search. |
| Account-scoped data | [Order route](src/app/api/orders/route.ts) returns unauthorized for a missing session. It filters order history by the session user and sets the buyer from that session for new orders. |

## Walkthrough
1. Open the gallery and trace the artwork data to the JSON handler and Mongoose model.
2. Sign in with two different roles and compare their authorized page flows.
3. Open buyer order history and explain how the API determines which orders belong to the account.

These checks cover the observed code paths. Test the gallery and access redirects in the deployed or local application during the viva.
