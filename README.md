# Product Management Dashboard

A modern, full-featured product management dashboard built with Next.js 14, TypeScript, and React Query. This application provides a complete solution for managing product inventory with CRUD operations, search, filtering, and pagination.

## Features

- **Product Management**
  - Create new products with detailed information
  - Edit existing products
  - Delete products with confirmation
  - View product details in a clean grid layout

- **Search & Filter**
  - Real-time search across product names and descriptions
  - Filter products by category
  - Combined search and filter functionality

- **Pagination**
  - Efficient pagination with 9 products per page
  - Easy navigation between pages
  - Page number indicators

- **Form Validation**
  - Comprehensive form validation using Zod
  - Real-time error feedback
  - Required field validation
  - Type-safe form handling with react-hook-form

- **State Management**
  - React Query for server state management
  - Optimistic updates
  - Automatic cache invalidation
  - Loading and error states

- **Responsive Design**
  - Mobile-first approach
  - Tablet and desktop optimized
  - Clean, modern UI with Tailwind CSS

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **State Management:** @tanstack/react-query (TanStack Query v5)
- **Form Handling:** react-hook-form + @hookform/resolvers
- **Validation:** Zod
- **HTTP Client:** Axios
- **Styling:** Tailwind CSS
- **API:** MockAPI.io (mock REST API)

## Prerequisites

 Before you begin, ensure you have installed:
  - Node.js (v18.0.0 or higher)
 - npm or yarn package manager

## 🔧 Installation & Setup

1. **Clone the repository**
     ```bash
   git clone <https://github.com/goodcoderCJ/Dummy-products>
   cd product-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the API endpoint** (Optional)
   
   The application uses a pre-configured MockAPI endpoint. If you want to use your own:
   
   - Create a free account at [mockapi.io](https://mockapi.io)
   - Create a new project and add a "products" resource with the following schema:
     ```json
     {
       "id": "string",
       "name": "string",
       "description": "string",
       "price": "number",
       "category": "string",
       "stock": "number",
       "imageUrl": "string",
       "createdAt": "string"
     }
     ```
   - Update the `API_BASE_URL` in `services/api.ts` with your endpoint

4. **Run the development server**
   ```bash
   npm run dev
   ```


   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Application Structure

```
product-management/
├── app/
│   ├── layout.tsx          # Root layout with React Query provider
│   ├── page.tsx            # Landing page
│   ├── products/
│   │   └── page.tsx        # Main products page
│   ├── providers.tsx       # Query client provider
│   └── globals.css         # Global styles
├── components/
│   ├── ui/
│   │   ├── Button.tsx      # Reusable button component
│   │   ├── Input.tsx       # Input, TextArea, Select components
│   │   ├── Modal.tsx       # Modal wrapper component
│   │   └── Feedback.tsx    # Loading, Error, Empty state components
│   ├── ProductModal.tsx    # Product create/edit modal
│   └── DeleteConfirmation.tsx  # Delete confirmation dialog
├── services/
│   └── api.ts              # API service layer
├── types/
│   └── product.ts          # TypeScript type definitions
└── package.json
```

## Key Components

### Products Page (`app/products/page.tsx`)
The main dashboard featuring:
- Product grid with responsive layout
- Search bar for filtering products
- Category dropdown filter
- Pagination controls
- Add/Edit/Delete actions

### ProductModal (`components/ProductModal.tsx`)
A comprehensive form for creating and editing products with:
- Form validation using Zod schema
- Error handling and display
- Image URL support
- Category selection

### API Service (`services/api.ts`)
Centralized API calls with:
- Type-safe request/response handling
- Client-side search and filtering
- Error handling
- Mock API integration

##  Usage Examples

### Creating a Product
1. Click the "Add Product" button in the header
2. Fill in the product details:
   - Name (required, max 100 characters)
   - Description (required, 10-500 characters)
   - Price (required, must be > 0)
   - Stock (required, must be >= 0)
   - Category (required)
   - Image URL (optional, must be valid URL)
3. Click "Create Product"

### Searching Products
- Type in the search bar to filter products by name or description
- Search is case-insensitive and updates in real-time

### Filtering by Category
- Select a category from the dropdown
- Combine with search for more specific results

##  Design Decisions

### Why React Query?
- **Automatic caching:** Reduces unnecessary API calls
- **Background updates:** Keeps data fresh without user interaction
- **Optimistic updates:** Better user experience
- **Built-in loading/error states:** Simplifies state management

### Why Zod + react-hook-form?
- **Type safety:** Validation schema is type-safe with TypeScript
- **Reusable schemas:** Can be shared across client and server
- **Better DX:** Automatic TypeScript inference from schema
- **Performance:** Only validates on blur/submit to reduce re-renders

### Why Tailwind CSS?
- **Rapid development:** Utility-first approach speeds up styling
- **Consistency:** Design system built into the framework
- **Responsive design:** Mobile-first utilities make it easy
- **Small bundle size:** Only used classes are included in production

### Why MockAPI.io?
- **Quick setup:** No backend needed for demonstration
- **RESTful:** Standard REST API endpoints
- **Persistent data:** Data persists across sessions
- **Easy to replace:** Can be swapped with real API without changing code structure

##  Future Enhancements

Potential improvements for production use:
- [ ] Bulk operations (multi-select delete)
- [ ] Advanced filtering (price range, stock status)
- [ ] Sorting options (by price, date, name)
- [ ] Product image upload
- [ ] Export products (CSV, PDF)
- [ ] User authentication
- [ ] Role-based permissions
- [ ] Product variants (size, color)
- [ ] Inventory tracking history
- [ ] Dark mode support

##  Known Limitations

- Search and filtering are client-side (for demo purposes with MockAPI)
- No image upload functionality (URL only)
- Limited to one API endpoint configuration
- No real-time updates between users

##  Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Create production build
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

