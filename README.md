# Startup Benefits Platform

A full-stack web platform providing exclusive SaaS deals for early-stage startups, indie hackers, and founders.
The platform allows users to browse, claim, and track premium SaaS benefits while enforcing eligibility rules.

---

## 1. Application Flow

1. **User Registration**
   - Users sign up with email and password.
   - Passwords are securely hashed before storing in the database.
   - On successful registration or login, the server issues a JWT token.

2. **User Login**
   - Users log in using their credentials.
   - JWT token is stored client-side and used to authenticate all protected API calls.

3. **Browsing Deals**
   - Frontend fetches all available deals from the backend.
   - Deals are visually categorized and filtered.
   - Restricted deals are visually marked to indicate verification requirement.

4. **Claiming Deals**
   - Users click the “Claim” button for a deal.
   - Backend validates:
     - User authentication via JWT
     - Deal existence
     - Eligibility for restricted deals
     - Duplicate claims

   - A claim record is created with a status of `pending`.

5. **User Dashboard**
   - Displays all claimed deals.
   - Each claim shows its status (`pending` or `approved`).
   - Frontend uses animations for smooth card transitions and improved UX.

---

## 2. Authentication and Authorization

- **Authentication:** JWT-based, stateless. Token stored in browser localStorage.
- **Authorization:** Backend enforces access rules:
  - Public deals → any authenticated user
  - Restricted deals → only verified users
  - Claiming → prevents duplicates
  - Dashboard → accessible only by authenticated users

> Note: Logout is implemented client-side by clearing the JWT, since the backend is stateless.

---

## 3. Claiming Deal Flow (Backend Logic)

1. Client sends a POST request with JWT to `/api/claims/:dealId`.
2. Server validates the JWT and fetches the user.
3. Deal is fetched from the database.
4. Validation rules applied:
   - Deal exists
   - User eligibility for restricted deals
   - Claim does not already exist

5. Claim is created:

```json
{
  "user": "<userId>",
  "deal": "<dealId>",
  "status": "pending"
}
```

6. Response returned to frontend.

This structure supports future approval workflows.

---

## 4. Frontend ↔ Backend Interaction

| Page         | API Endpoint               | Purpose                            |
| ------------ | -------------------------- | ---------------------------------- |
| Login        | `POST /api/auth/login`     | Authenticate user and obtain token |
| Register     | `POST /api/auth/register`  | Create new user                    |
| Deals List   | `GET /api/deals`           | Fetch all deals                    |
| Deal Details | `GET /api/deals/:id`       | Fetch deal info                    |
| Claim Deal   | `POST /api/claims/:dealId` | Claim a deal                       |
| Dashboard    | `GET /api/claims/my`       | Fetch user's claimed deals         |

Frontend handles presentation, backend handles business logic and validation.

---

## 5. Known Limitations

- No email verification system for users
- Claim approval is not managed by an admin yet
- No rate limiting or caching implemented
- Pagination for deals not implemented
- Role-based access (admin vs user) is not included

---

## 6. Future Improvements

- Add email verification and password reset flows
- Admin dashboard for claim approval
- Implement caching (Redis) for performance
- Add request throttling and logging
- Add deal expiration and tiered access
- Add database indexing for scalability

---

## 7. UI and Performance Considerations

- Page transitions, card animations, and micro-interactions implemented with Framer Motion for a polished user experience.
- Skeleton loaders provide feedback during data fetching.
- Locked deals visually indicate restricted access.
- Component-based structure enables scalability and easier maintenance.
- Buttons provide tactile feedback for usability.

---

## 8. Architectural Decisions

| Choice                | Reason                                                  |
| --------------------- | ------------------------------------------------------- |
| REST API              | Predictable, simple, fits CRUD-style workflows          |
| JWT                   | Stateless, scalable, avoids server session storage      |
| Mongoose              | Provides schema validation and easy MongoDB integration |
| Next.js App Router    | Modern routing and better frontend performance          |
| Separate Claim Entity | Supports extensibility and workflow expansion           |

---

## 9. Data Models

**User**

- name
- email
- passwordHash
- isVerified

**Deal**

- title
- description
- category
- partnerName
- accessLevel (public/restricted)

**Claim**

- user (reference)
- deal (reference)
- status (`pending` or `approved`)

---

## 10. System Design Thinking

- Stateless JWT allows horizontal scaling.
- Claims are separate from users/deals, supporting future features like approval workflows.
- Frontend animations enhance usability without compromising performance.
- The design ensures clear separation of concerns between UI and backend logic.

---
