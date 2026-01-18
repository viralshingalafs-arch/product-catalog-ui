# Product Catalog UI

React application for managing products. Built with Material UI and connected to a Spring Boot backend.

## Getting Started

You'll need Node.js installed. I've been using v14+ but any recent version should work.

```bash
npm install
npm start
```

The app runs on `http://localhost:3000` by default. The dev server will automatically open it in your browser.

## Tech Stack

- **React 19** - UI framework
- **Material UI** - Component library for styling
- **Axios** - HTTP client for API calls
- **Create React App** - Build tooling and configuration

## Project Structure

```
src/
├── components/          # React components
│   ├── ProductList.js   # Main product listing with table
│   └── CreateProductModal.js  # Modal for creating products
├── services/            # API service layer
│   ├── api.js          # Axios instance configuration
│   └── productService.js  # Product API calls
├── utils/              # Utility functions
└── App.js              # Root component
```

## Environment Variables

Create a `.env` file in the root if you need to point to a different backend:

```
REACT_APP_API_BASE_URL=http://localhost:8080
```

If you don't set this, it defaults to `http://localhost:8080`.

## Features

- View all products in a table format
- Create new products via modal dialog
- Error handling with user-friendly messages
- Loading states and snackbar notifications

## API Integration

The app connects to the product-service backend. Make sure it's running on port 8080 (or update the base URL).

Endpoints used:
- `GET /api/products` - Fetch all products
- `POST /api/products` - Create a new product

## Development Notes

- Uses React StrictMode in development, which can cause double renders. This is handled in the code.
- CORS is configured on the backend to allow requests from `localhost:3000`
- All API errors are logged to the console for debugging

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Troubleshooting

**CORS errors?** Check that the backend is running and CORS is configured properly.

**API calls failing?** Verify the backend URL is correct and the service is running.

**Port already in use?** The app will prompt you to use a different port if 3000 is taken.
