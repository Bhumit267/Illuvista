# IlluVista product requirements

## Purpose
IlluVista is a web marketplace where buyers discover digital artwork and artists manage listings. It gives administrators a separate area for platform oversight.

## Users and workflows
- Visitors can browse the gallery and discover artwork without signing in.
- Buyers can sign in and use their account area to view orders.
- Artists can sign in and enter the dashboard to manage their artwork.
- Administrators have a dedicated area, with access controlled by the role in the session.

## Acceptance checks
1. Open the gallery as a visitor and verify that artwork can be displayed. Exercise an empty category and check the resulting UI.
2. Sign in as a buyer and verify the account view. Verify that the admin area redirects a buyer.
3. Sign in as an artist and verify access to the artist dashboard.
4. Verify that an order request without a valid session is rejected, and that the buyer order history is scoped to the current account.

## Scope
The assessed scope is gallery discovery, role-dependent navigation, artwork records and account-scoped orders. A live payment settlement flow is outside this assessment scope.
