export const categories = [
  "All",
  "Project Overview",
  "Frontend Architecture",
  "Authentication & Authorization",
  "Backend & API Engineering",
  "Database & Performance",
  "Payments & Reliability",
];

export const faqData = [
  // Project Overview
  {
    id: "faq-1",
    category: "Project Overview",
    question: "What is the main objective of this e-commerce project?",
    answer:
      "The objective was to build a full-stack MERN e-commerce application demonstrating practical engineering concepts, including authentication, role-based access control, product management, cart and order workflows, payment integration, inventory management, and admin analytics. My primary focus was maintainability, performance, scalability, and reliable transaction handling.",
  },
  {
    id: "faq-2",
    category: "Project Overview",
    question: "What technologies and libraries did you use?",
    answer:
      "The frontend uses React 19, JavaScript/JSX, React Router v7, Redux Toolkit, TanStack Query, Tailwind CSS v4, shadcn/ui, Radix UI, Framer Motion, Axios, React Hook Form, Zod, and Lucide React. The backend uses Node.js, Express.js, TypeScript, MongoDB with Mongoose, Redis, BullMQ, JWT, and Zod. Stripe and Razorpay are integrated for payments.",
  },
  {
    id: "faq-3",
    category: "Project Overview",
    question:
      "How is the application divided into user and admin functionality?",
    answer:
      "The application has two roles: USER and ADMIN. Users can browse products, manage their carts, checkout, make payments, and view their own orders. Admins manage products, inventory, customer orders, refunds, and analytics, while shopping and checkout functionality is restricted to USER accounts.",
  },

  // Frontend Architecture
  {
    id: "faq-4",
    category: "Frontend Architecture",
    question: "How did you structure the frontend application?",
    answer:
      "I organized the frontend around reusable components, layouts, pages, routing, and centralized state management. I separated authentication, user-facing functionality, and admin functionality to keep the application maintainable and make individual features easier to extend.",
  },
  {
    id: "faq-5",
    category: "Frontend Architecture",
    question: "How did you implement routing and protected routes?",
    answer:
      "I used React Router v7 to manage public, authenticated, and role-specific routes. Protected routes check the authentication state and user role before rendering restricted pages. Unauthenticated users are redirected to login, while users without the required role cannot access admin functionality.",
  },
  {
    id: "faq-6",
    category: "Frontend Architecture",
    question: "How did you manage server state and global application state?",
    answer:
      "I used Redux Toolkit with createAsyncThunk for application-level asynchronous operations and TanStack Query for server-state management where appropriate, particularly product data. This separates shared application state from server data fetching, caching, and synchronization.",
  },
  {
    id: "faq-7",
    category: "Frontend Architecture",
    question: "How did you handle form validation and API communication?",
    answer:
      "I used React Hook Form with Zod for form handling and schema-based validation. Axios handles HTTP communication with the backend, while centralized API configuration and interceptors help manage authentication and consistent request handling.",
  },

  // Authentication & Authorization
  {
    id: "faq-8",
    category: "Authentication & Authorization",
    question: "How did you implement authentication using JWT?",
    answer:
      "I implemented access and refresh token authentication. The short-lived access token is used for authenticated API requests, while the refresh token is stored in an HTTP-only cookie and is used to obtain a new access token when required.",
  },
  {
    id: "faq-9",
    category: "Authentication & Authorization",
    question: "How does automatic token refresh work?",
    answer:
      "When the access token expires, the frontend can request a new one through the refresh endpoint using the existing refresh-token cookie. The backend validates the refresh session and issues a new access token, allowing the user to continue without manually logging in again.",
  },
  {
    id: "faq-10",
    category: "Authentication & Authorization",
    question: "How did you implement Role-Based Access Control (RBAC)?",
    answer:
      "I implemented two roles: USER and ADMIN. Backend authentication middleware verifies the access token and checks the user's role against the permissions required by each route. Frontend protected routes provide the corresponding navigation and page-level restrictions, but backend authorization remains the actual security boundary.",
  },
  {
    id: "faq-11",
    category: "Authentication & Authorization",
    question: "How do you prevent users from accessing other users' orders?",
    answer:
      "The backend identifies the authenticated user and scopes order queries to that user's ID. Admin endpoints use separate authorization rules to access customer orders. This ensures that changing an order ID in the frontend does not grant access to another user's data.",
  },

  // Backend & API Engineering
  {
    id: "faq-12",
    category: "Backend & API Engineering",
    question: "How did you structure the backend and handle errors?",
    answer:
      "I used a modular Express.js architecture with separate configuration, controllers, middleware, models, routes, schemas, utilities, and error-handling modules. An async handler forwards asynchronous errors to centralized error middleware, which normalizes application and MongoDB errors into consistent API responses.",
  },
  {
    id: "faq-13",
    category: "Backend & API Engineering",
    question: "How did you design the product and order APIs?",
    answer:
      "I designed REST APIs around individual resources. Product endpoints support searching, filtering, sorting, and pagination, while order endpoints support order creation, retrieving the authenticated user's orders, and viewing individual order details. Admin endpoints separately handle product management, order updates, and inventory operations.",
  },
  {
    id: "faq-14",
    category: "Backend & API Engineering",
    question:
      "How did you handle product deletion without losing historical order information?",
    answer:
      "I implemented soft deletion for products using an isActive field instead of permanently removing product records. This allows deleted products to be excluded from normal product listings while preserving their historical references in existing orders.",
  },

  // Database & Performance
  {
    id: "faq-15",
    category: "Database & Performance",
    question: "How did you optimize MongoDB queries?",
    answer:
      "I used indexes based on actual query patterns, including product category and price, product ratings, order ownership and creation date, and user email. I also focused on filtering and projecting data early, reducing unnecessary database reads, and avoiding expensive joins on large datasets.",
  },
  {
    id: "faq-16",
    category: "Database & Performance",
    question: "Why did you use Redis in this application?",
    answer:
      "I used Redis as a caching layer to reduce repeated database reads and improve frequently accessed data retrieval. I also designed the connection handling to allow the application to continue operating without cache when Redis is unavailable, falling back to the database.",
  },
  {
    id: "faq-17",
    category: "Database & Performance",
    question:
      "How did you handle asynchronous operations and background processing?",
    answer:
      "I used BullMQ with Redis for background processing. One important example is sending order confirmation emails after successful payment, so email delivery does not unnecessarily delay the payment confirmation response. This also provides a mechanism for handling background job failures and retries.",
  },

  // Payments & Reliability
  {
    id: "faq-18",
    category: "Payments & Reliability",
    question:
      "How did you implement payment processing and prevent duplicate payments?",
    answer:
      "I integrated Stripe and Razorpay using a common order and payment workflow. The backend creates a pending order and initializes payment, while signed gateway notifications are verified server-side before marking the order as paid. I also implemented idempotency to protect against duplicate payment processing and repeated requests.",
  },
];

export default faqData;
