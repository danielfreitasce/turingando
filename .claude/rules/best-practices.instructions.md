---
description: always
paths:
  - src/**/*.ts
---

<!-- Tip: Use /create-instructions in chat to generate content with agent assistance -->

Hey there. Coming from a senior perspective, building with React isn't just about making things work—it's about making them maintainable, scalable, and resilient against the chaos of the open web.

Here is a roadmap of best practices and security essentials for modern React development.

---

## 🛠 Core Development Best Practices

### 1. Component Architecture & Composition

Stop trying to build "God Components." Aim for small, single-responsibility units.

- **Composition over Inheritance:** Use the `children` prop to create flexible layouts.
- **Functional Components & Hooks:** Class components are legacy. Stick to functional components and custom hooks to extract logic from the UI.
- **Keep State Local:** Don't lift state higher than it needs to go. This prevents unnecessary re-renders across your component tree.

### 2. TypeScript is Non-Negotiable

In a professional environment, "Plain JS" is a technical debt factory.

- Define **Interfaces** for props and API responses.
- Use `Discriminated Unions` for complex state (e.g., loading, error, success).
- It provides self-documenting code and catches bugs before they hit the browser.

### 3. Performance Optimization

React is fast, but you can still make it sluggish if you're not careful.

- **Memoization:** Use `React.memo`, `useMemo`, and `useCallback`—but don't over-optimize. Use them when you actually notice performance bottlenecks or to stabilize object references for dependencies.
- **Code Splitting:** Use `React.lazy` and `Suspense` to split your bundles by route. There's no reason a user on the Login page should download the entire Admin Dashboard code.

---

## 🛡 Security Best Practices (The "Shield" Layer)

Security in React isn't just about "not using `eval()`." It’s about understanding how data flows from the server to the user's eyes.

### 1. Cross-Site Scripting (XSS) Prevention

React escapes strings by default, which is great, but developers often find ways to break this.

- **Avoid `dangerouslySetInnerHTML`:** If you absolutely must use it, sanitize the HTML first using a library like **DOMPurify**.
- **Validate URLs:** Never pass a user-provided string directly into an `href` or `src`. A user could inject `javascript:alert('XSS')`.

### 2. Handling Sensitive Data

- **Environment Variables:** Use `.env` files for API URLs, but **never** store secrets (like private API keys) there. Anything in your React code is visible to the public once bundled.
- **JWT & Authentication:** Store tokens in **HttpOnly Cookies** rather than `localStorage`. LocalStorage is accessible via JavaScript, making it a prime target for XSS attacks.

### 3. Dependency Management

Your app is only as secure as the packages you import.

- **Audit regularly:** Run `npm audit` or use tools like **Snyk** to catch vulnerabilities in your `node_modules`.
- **Keep React Updated:** Security patches are often bundled into minor version updates.

### 4. Secure Communication

- **Content Security Policy (CSP):** Implement a strong CSP header on your server to restrict which domains the browser is allowed to communicate with.
- **Input Validation:** Don't rely solely on client-side validation (like Zod or Yup). It’s for UX. Always assume the data coming from the client is malicious and validate it again on the backend.

---

## 🚦 Summary Table: Senior Level "Do's and Don'ts"

| Feature      | The "Junior" Way                        | The "Senior" Way                                |
| ------------ | --------------------------------------- | ----------------------------------------------- |
| **State**    | Global everything (Redux for a toggle). | Local state + Context/Zustand for true globals. |
| **Logic**    | 200 lines of `useEffect` in one file.   | Custom hooks (`useAuth`, `useOrders`).          |
| **Security** | `localStorage.setItem('token', T)`.     | `HttpOnly` Cookies.                             |
| **Styling**  | Messy global `.css` files.              | Tailwind CSS or CSS Modules.                    |

---
