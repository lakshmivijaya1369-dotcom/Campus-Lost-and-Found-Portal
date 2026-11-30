# SAI UNIVERSITY
## School of Computing and Data Science
### B.Tech Computer Science | Academic Year 2026–2027
### Web Technology and Internet Programming — Individual Project

# Campus Lost and Found Portal

**Student Name:** [Enter your name]  
**Register / Student ID:** [Enter your ID]  
**Faculty:** [Enter faculty name]  
**Submission Date:** 30 November 2026

> Important: This is a content template, not a confirmed official Sai University cover-page format. Copy this content into the prescribed university report template and apply its exact margins, fonts, page numbering and declaration format.

## Abstract
CampusFind is a responsive, database-driven web application that helps university students report lost and found belongings. Users can register, log in, create item reports, search and filter listings, submit claims and monitor their activity. Item owners can review claims, while administrators can monitor listings, claims and basic statistics. The application uses HTML5, CSS3 and JavaScript on the frontend, Node.js and Express.js on the backend, and MongoDB for persistent storage.

## 1. Introduction
Students may lose personal belongings in classrooms, laboratories, libraries and common areas. A central portal makes reports discoverable and provides a structured way for a possible owner to submit a claim.

## 2. Problem Statement
There is no single searchable place for students to publish and find campus lost-and-found reports. The system must provide secure user access, item reporting, searching, claims and administration.

## 3. Objectives
- Build a responsive full-stack web application.
- Implement registration, login and protected user routes.
- Support lost/found item CRUD operations.
- Provide keyword search, category/location/type filters and date sorting.
- Allow users to submit and review claims.
- Provide an admin dashboard with basic statistics.
- Test APIs using Postman and deploy the application.

## 4. Technology Stack
| Layer | Technology | Use |
|---|---|---|
| Frontend | HTML5 | Semantic structure and forms |
| Styling | CSS3 | Responsive layout |
| Client logic | JavaScript ES6+ | DOM, Fetch API, async/await |
| Backend | Node.js | JavaScript runtime |
| Web framework | Express.js | Routes and middleware |
| Database | MongoDB + Mongoose | Persistent data and schemas |
| Security | bcryptjs, JWT, Helmet, rate limit | Password hashing and access control |
| API testing | Postman | Request/response testing |
| Version control | Git and GitHub | Source control |
| Hosting | Render (or approved host) | Deployment |

## 5. System Design
### 5.1 Architecture
Browser (HTML/CSS/JavaScript) → Fetch API → Express routes and middleware → Mongoose models → MongoDB database. Responses are returned as JSON and rendered dynamically in the browser.

### 5.2 Main Modules
1. Authentication module — registration, login, logout and current-user lookup.
2. Item module — create, view, update, delete, search and filter reports.
3. Claim module — claim submission and owner/admin review.
4. User dashboard — personal listings and claims.
5. Admin module — statistics, all claims and item status updates.

### 5.3 Database Design
**User:** name, email, hashed password, role, timestamps.  
**Item:** title, category, description, location, date, type, image URL, status, creator reference, timestamps.  
**Claim:** item reference, claimant reference, message, proof, status, reviewer reference, timestamps.

Relationships: one user can create many items; one item can receive claims; one user can submit claims. A unique compound index prevents the same user from submitting duplicate claims for the same item.

## 6. Implementation
Describe the frontend pages, form validation, JavaScript event handlers, Fetch API, Express routes, middleware, JWT verification, role checks, Mongoose models, CRUD operations and error handling. Add selected code snippets with explanations and line numbers from your final implementation.

### Additional Feature
Date sorting is implemented in the item listing API. The `sort` query parameter accepts `newest` or `oldest`, and the frontend exposes a date-sort selector.

## 7. Screenshots
Insert your own screenshots after running the application:
- Figure 1: Home page
- Figure 2: Registration and login
- Figure 3: Lost/found item report form
- Figure 4: Search and filter results
- Figure 5: Item claim form
- Figure 6: User dashboard
- Figure 7: Admin dashboard
- Figure 8: Deployed application

## 8. API Testing
Import `postman/CampusFind.postman_collection.json`. Execute the requests and insert genuine Postman screenshots with status codes and response bodies. Include at least eight test cases covering:
1. Successful registration
2. Successful login
3. Invalid login
4. Public item retrieval
5. Item creation with valid input
6. Item creation without authentication
7. Claim submission
8. Item update
9. Unauthorized admin access
10. Admin statistics access
11. Invalid item ID
12. Search and date sorting

Do not mark a test as passed until you have run it and captured its actual response.

## 9. Deployment
**GitHub URL:** [Paste your repository URL]  
**Live application URL:** [Paste your deployed URL]  
**Database:** MongoDB Atlas  
Explain the hosting steps and environment variables. Never include secret values in the report.

## 10. Results and Discussion
After testing, describe which features worked, observed outcomes, limitations and any fixes made. Attach evidence from your own run.

## 11. Conclusion
CampusFind demonstrates how a full-stack web application can support campus lost-and-found workflows. It combines responsive frontend development, REST APIs, persistent database operations, authentication, authorization and API testing.

## 12. Future Enhancements
- Email or in-app notifications
- Cloud image storage
- Duplicate-item similarity alerts
- Campus map and building-specific search
- More detailed analytics and audit logs

## 13. References
- Node.js documentation: https://nodejs.org/docs/
- Express documentation: https://expressjs.com/
- MongoDB documentation: https://www.mongodb.com/docs/
- Mongoose documentation: https://mongoosejs.com/docs/
- MDN Web Docs: https://developer.mozilla.org/
- Postman documentation: https://learning.postman.com/docs/

## 14. AI-Use Disclosure
AI assistance was used to help plan the project structure, explain implementation concepts and draft portions of code/documentation. The student must review, test, understand and be able to explain every submitted component, and update this statement to accurately reflect actual use and university policy.

## 15. Student Declaration
[Insert the exact declaration text from the official Sai University report format and sign as required.]
