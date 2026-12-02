# MiniShop – UI States Gallery

## Project Overview

This project demonstrates how to manage different user interface (UI) states in a React e-commerce application.

An application does not always display data immediately. Sometimes it needs to wait for an API response, handle an error, display an empty result, or update information when a user changes a selection.

For this project, we used React, JavaScript, Tailwind CSS, and the DummyJSON API to implement and demonstrate these situations.

The main goal was to make the application user-friendly by showing users what is happening instead of leaving them with a blank screen while information loads.

## Technologies Used

- React – for building reusable components and managing application state.
- JavaScript – for application logic and handling API requests.
- Tailwind CSS – for styling the application.
- Vite – for running the development server.
- DummyJSON API – for retrieving sample product data.
- React Error Boundary – for handling unexpected component errors.
- Git and GitHub – for version control and project management.

---

# 1. Project Setup

We started by creating a React project using Vite.

### Step 1: Create the project

We created a project called `mini-shop`.

### Step 2: Install dependencies

We installed the project dependencies and Tailwind CSS.

```bash
npm install
npm install tailwindcss @tailwindcss/vite
```

We also installed React Error Boundary:

```bash
npm install react-error-boundary
```

### Step 3: Configure Tailwind CSS

In `vite.config.js`, we imported the Tailwind Vite plugin and added it to the Vite plugins.

This allowed us to use Tailwind CSS utility classes throughout the project.

### Step 4: Set up the project styles

In `src/index.css`, we imported Tailwind CSS and added basic global styles.

We selected a dark blue, light blue, white, and gold color scheme for the application.

### Step 5: Organize the project

We organized the source code into folders:

- `components` – reusable UI components.
- `hooks` – custom React hooks.
- `pages` – application pages.
- `services` – API requests.

This made the project easier to understand and maintain.

---

# 2. Skeleton Loading States

## What are skeletons?

Skeletons are placeholder elements displayed while an application is waiting for data.

Instead of showing a blank page or a loading message, the application displays shapes that resemble the content that will eventually appear.

For example, while products are loading, we display placeholder product cards.

## Why did we use skeletons?

We used skeletons to:

- Improve the loading experience.
- Show users where information will appear.
- Avoid displaying an empty page.
- Make the transition from loading to loaded content feel smoother.

## How we implemented skeletons

We created three skeleton components.

### A. ProductCardSkeleton

File: `src/components/ProductCardSkeleton.jsx`

We created a placeholder that resembles the actual ProductCard component.

It contains:

- A placeholder for the product image.
- A placeholder for the product category.
- A placeholder for the product title.
- Placeholders for the price and rating.
- A placeholder for the product button.

We used Tailwind CSS classes to control their sizes and positions.

We also used the `skeleton` CSS class to create a moving loading animation.

### B. ProductGridSkeleton

File: `src/components/ProductGridSkeleton.jsx`

Instead of creating skeleton cards manually, we reused ProductCardSkeleton.

We used `Array.from()` to generate eight placeholder cards.

This allowed us to display multiple skeleton cards in the same grid layout as the real products.

### C. ProductDetailsSkeleton

File: `src/components/ProductDetailsSkeleton.jsx`

We created another skeleton for the product details page.

It contains:

- A large image placeholder.
- A title placeholder.
- A price placeholder.
- Description placeholders.
- A button placeholder.

This represents the layout users expect when viewing an individual product.

## How skeletons are displayed

In `src/pages/Products.jsx`, we check whether products are still loading.

If loading is true, we display ProductGridSkeleton.

When the API request finishes successfully, React displays the actual ProductCard components instead.

---

# 3. Delayed Spinner

## What is a delayed spinner?

A delayed spinner is a loading indicator that appears only when a request takes longer than a specified amount of time.

For example, if an API responds very quickly, there is no need to show a spinner for a fraction of a second.

Showing a spinner for every request can make the application feel slower than it really is.

## Why did we implement it?

We wanted to prevent unnecessary loading indicators from appearing when data loads quickly.

## How we implemented it

File: `src/hooks/useDelayedFlag.js`

### Step 1: Create a custom hook

We created a custom hook called `useDelayedFlag`.

It accepts two arguments:

- `value` – tells the hook whether loading is happening.
- `delay` – determines how long to wait before showing the loading indicator.

We used `useState` to store whether the loading indicator should appear.

### Step 2: Use useEffect

We used `useEffect` to monitor the loading value.

When loading starts, we create a timeout using `setTimeout()`.

The timeout waits for 350 milliseconds before changing the state to true.

### Step 3: Clear the timeout

We used `clearTimeout()` inside the effect cleanup function.

This prevents an unnecessary delayed update when loading finishes before the timeout.

### Step 4: Use the hook in useProducts

In `src/hooks/useProducts.js`, we imported `useDelayedFlag`.

We used it to delay the initial loading indicator.

This means fast API responses do not unnecessarily display a loading spinner.

---

# 4. Refreshing State

## What is a refreshing state?

A refreshing state happens when the application already has data but needs to retrieve updated information.

For example, when a user changes the product category, the application needs to fetch products belonging to the new category.

Instead of immediately removing the existing products, we keep them visible while the new request is running.

## Why did we implement it?

We wanted to avoid a blank screen every time the user changes a category.

Keeping the old products visible gives users a smoother experience.

## How we implemented it

File: `src/hooks/useProducts.js`

### Step 1: Store the products

We used `useState` to store the products returned by the API.

```js
const [products, setProducts] = useState([]);
```

### Step 2: Track the fetching state

We created another state to indicate whether a request is running.

```js
const [isFetching, setIsFetching] = useState(true);
```

### Step 3: Fetch products when the category changes

We used `useEffect` to fetch products whenever the selected category changes.

The selected category is included in the dependency array.

### Step 4: Keep the existing products

We did not clear the products before making another request.

This allows the old products to remain visible while new products are being fetched.

### Step 5: Identify refreshing

We used the following condition:

```js
refreshing: isFetching && products.length > 0
```

This tells us that a request is running and products are already available.

### Step 6: Change the appearance of the grid

In `src/pages/Products.jsx`, we used conditional Tailwind classes.

When refreshing, the product grid becomes faded using:

```jsx
refreshing ? "pointer-events-none opacity-40" : "opacity-100"
```

We also display the message:

**Updating products...**

When the new products arrive, the grid returns to full opacity.

---

# 5. Error States

## What are error states?

An error state is what an application displays when something goes wrong.

For example:

- The internet connection is unavailable.
- The API server is not responding.
- The requested data cannot be found.
- A request fails.

## Why did we implement error states?

Without error handling, users may see a blank page when something goes wrong.

We wanted to explain the problem and give users an opportunity to try again.

## How we implemented error states

File: `src/components/ErrorState.jsx`

### Step 1: Create a reusable ErrorState component

We created a component that accepts two props:

- `message` – explains what went wrong.
- `onRetry` – allows the user to try the request again.

### Step 2: Display the error message

We used the `message` prop to display the error returned by the API.

We also used `role="alert"` so assistive technologies can identify the error message.

### Step 3: Add a retry button

We created a button that calls the `onRetry` function.

### Step 4: Connect retry to the API request

In `useProducts.js`, we created a retry function that increases a counter.

The counter is included in the `useEffect` dependency array.

When it changes, the API request runs again.

### Step 5: Display the error in Products

In `src/pages/Products.jsx`, we check whether an error exists.

If there are no products to display and the request fails, we show ErrorState.

If products are already visible during a failed refresh, we keep them on the screen and display the error message.

---

# 6. Error Boundaries

## What is an Error Boundary?

An Error Boundary is a React component that catches certain JavaScript errors in its child component tree during rendering.

It prevents an error in one part of the interface from automatically breaking the entire application.

## Why did we implement Error Boundaries?

We wanted to handle unexpected component errors and provide users with a recovery option.

## How we implemented them

We installed the `react-error-boundary` package.

```bash
npm install react-error-boundary
```

### A. Application-level Error Boundary

File: `src/App.jsx`

We imported ErrorBoundary from `react-error-boundary`.

We wrapped the main application inside it.

We also created a fallback component that displays:

- An error heading.
- A short explanation.
- A button to reset the error boundary.

This provides a fallback when an unexpected error occurs in the application