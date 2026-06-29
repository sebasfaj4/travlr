# Travlr Getaways — Full Stack Web Application
**CS 465 Full Stack Development I | SNHU**
**Student: Pablo Fajardo**

---

## CS 465 Module Eight Journal — Full Stack Development Reflection

---

### Architecture

**Compare Express HTML, JavaScript, and the Angular single-page application (SPA).**

This project used three different frontend approaches, each serving a distinct purpose. The customer-facing side of Travlr Getaways was built with Express and server-side rendered HTML using the Handlebars templating engine. With this approach, the server generates a complete HTML page for every request and sends it to the browser. This is straightforward and works well for content that does not change frequently, but it requires a full page reload every time the user navigates, which can feel slow.

JavaScript was woven throughout the project — both on the server side via Node.js/Express and on the client side — to handle logic, routing, and dynamic behavior. It is the language that ties the entire stack together, from handling HTTP requests and business logic on the backend to manipulating the DOM on the frontend.

The Angular SPA used for the admin panel operates very differently. Angular loads a single HTML shell and then dynamically swaps content in and out without ever doing a full page reload. Once the initial bundle is downloaded, navigation is nearly instant because the client handles routing and rendering rather than the server. This makes Angular ideal for the admin dashboard, where a logged-in user is making frequent, interactive changes to trip data and needs a fast, responsive interface.

**Why did the backend use MongoDB as a NoSQL database?**

MongoDB was the right fit for this project for several reasons. Travel data — trips, descriptions, images, pricing — is naturally document-shaped and can vary from record to record. MongoDB's flexible, schema-less document model (using JSON-like BSON documents) means we can store nested objects and arrays directly without forcing the data into rigid relational tables. It also integrates seamlessly with Node.js through Mongoose, making it simple to define models, validate data, and query the database using JavaScript. For a full stack JavaScript application, having JavaScript on the frontend, backend, and in the database layer creates a consistent development experience and eliminates the friction of mapping between incompatible data formats.

---

### Functionality

**How is JSON different from JavaScript?**

JSON (JavaScript Object Notation) is a lightweight data format used to represent structured data as text. It looks similar to a JavaScript object literal, but it is not the same thing. JSON is purely a text-based data format — it has no functions, no methods, and no undefined values. Every key must be a quoted string, and values can only be strings, numbers, booleans, arrays, objects, or null. JavaScript, on the other hand, is a full programming language with functions, classes, closures, prototypes, and much more. JSON is simply a serialization format that JavaScript (and many other languages) can read and write.

**How does JSON connect the frontend and backend?**

JSON is the universal handshake between the frontend and backend in this application. When the Angular admin panel needs a list of trips, it sends an HTTP GET request to the Express API. The backend queries MongoDB, retrieves the trip documents, serializes them as JSON, and sends the response. Angular receives that JSON string, deserializes it into JavaScript objects, and binds the data to the UI. When an admin creates or updates a trip, the Angular form serializes the input as a JSON payload in the request body, the Express API parses it, and Mongoose writes it to MongoDB. JSON is what makes this two-way communication possible across completely separate environments.

**Describe examples where code was refactored to improve functionality and efficiency.**

One of the clearest examples of refactoring in this project was the migration from hardcoded HTML trip data to database-driven content. Early in the project, trip listings were embedded directly in static HTML files. Refactoring moved that data into MongoDB and replaced the hardcoded markup with Handlebars templates that populated dynamically from the database — making it trivial to add, remove, or edit trips without touching the source code.

Another example was restructuring the Express routing and middleware order. During development, the static file middleware was placed before the route definitions, which caused route handlers to be shadowed by static files. Refactoring the middleware order — placing routes before the static middleware — resolved the conflict and made the routing logic cleaner and more predictable.

On the Angular side, breaking out shared logic into services (like the trip data service) rather than duplicating HTTP calls in each component was another meaningful refactor. It centralized data fetching, made the components leaner, and made future changes to the API endpoint require updates in only one place.

**What are the benefits of reusable UI components?**

Reusable components are one of Angular's greatest strengths and one of the most valuable habits a developer can build. When a piece of UI — like a trip card, a navigation bar, or a form — is extracted into its own component, it can be used in multiple places without duplicating code. This means that fixing a bug or updating the design in one component automatically propagates everywhere that component is used. It also makes the codebase easier to reason about, since each component has a single responsibility. During this project, creating a dedicated trip-card component meant the trip list view and the edit view could both rely on the same display logic, reducing inconsistency and the surface area for bugs.

---

### Testing

**Explain methods, endpoints, and security in a full stack application.**

A full stack application exposes functionality through API endpoints — specific URLs that accept HTTP methods (GET, POST, PUT, DELETE) and return structured responses. In this project, the `/api/trips` endpoint responds to GET requests by returning all trips and to POST requests by creating a new one. Individual trips can be retrieved, updated, or deleted via `/api/trips/:tripCode`. Each endpoint maps to a handler function in Express that validates the request, interacts with the database through Mongoose, and returns an appropriate HTTP status code along with a JSON response body.

Security is layered into these endpoints using JWT (JSON Web Token) authentication. When an admin logs in with valid credentials, the server issues a signed JWT. For any protected route — creating, editing, or deleting a trip — the client must include that token in the Authorization header. Express middleware intercepts the request, verifies the token's signature and expiration, and either allows the request to proceed or returns a 401 Unauthorized response. This ensures that only authenticated admins can modify data.

**How does authentication/security make testing more complex?**

Testing unsecured public endpoints is straightforward: send a request, check the response. Protected endpoints add a layer of complexity because every test must first authenticate to obtain a valid JWT and then include that token in subsequent requests. During manual testing in tools like Postman, this means running the login request first, copying the returned token, and pasting it into the Authorization header of the next request. Forgetting this step produces a 401 error that can be misleading if you are not sure whether the issue is the token itself or the endpoint logic. In automated test suites, the same pattern applies — a setup step must handle authentication before the actual test cases can run. Security also raises questions about edge cases that do not exist in unsecured systems: What happens when a token is expired? What if the token is malformed or tampered with? These scenarios all need to be tested to ensure the application handles them gracefully.

---

### Reflection

**How has this course helped you reach your professional goals?**

CS 465 was one of the most directly applicable courses in my program. My professional goal is to build real products — businesses and platforms that solve real problems — and full stack development is the foundation that makes that possible. Before this course, I had exposure to individual pieces of the stack, but I had never built a complete system end-to-end with a consistent architecture. Working through Travlr Getaways taught me how all the layers connect: how a user action on a frontend form becomes a database write on a server, and how that data flows back to the UI. That mental model — knowing how the whole system works — makes me a more confident builder and a better collaborator when working with other developers.

**What skills did you learn, develop, or master that make you more marketable?**

This course significantly advanced my skills across several areas that employers actively look for:

- **Node.js and Express** — I now understand how to build RESTful APIs, handle routing, write middleware, and structure a backend application.
- **Angular and SPA architecture** — I understand component-based UI development, two-way data binding, services, and how Angular's change detection works.
- **MongoDB and Mongoose** — I can design document schemas, write queries, and connect a Node application to a NoSQL database.
- **JWT authentication** — I understand how stateless token-based authentication works and how to implement it across a full stack.
- **Full stack architecture thinking** — Perhaps most importantly, I can now look at a project and reason about how to structure it end-to-end, which technologies to choose, and how the pieces fit together.

These are practical, in-demand skills. The combination of frontend, backend, and database knowledge in a single developer — a true full stack skill set — is something that startups, agencies, and product companies actively hire for. This course moved me meaningfully closer to being that developer.

---

## AI Usage Acknowledgment

I used ChatGPT/AI assistance to help organize and improve the wording of this reflection. I reviewed, edited, and verified all final content to ensure it accurately represents my own understanding and experience from this course.

---

*Repository: [https://github.com/sebasfaj4/travlr](https://github.com/sebasfaj4/travlr)*
