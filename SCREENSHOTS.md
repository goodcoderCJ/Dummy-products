# Application Screenshots

## Overview

This document provides visual documentation of the Product Management Dashboard application.

## How to Capture Screenshots

Since this is a code-only submission, here are the key views you should capture when running the application:

### 1. Landing Page (/)

**URL:** `http://localhost:3000`

**What to show:**
- Hero section with application title
- Feature list with checkmarks
- "View Products" call-to-action button
- Clean, gradient background

**Screenshot notes:**
- Full page view
- Shows the welcoming interface

---

### 2. Products List - Empty State

**URL:** `http://localhost:3000/products` (before adding products)

**What to show:**
- Empty state illustration
- "No products yet" message
- "Add Product" button

**Screenshot notes:**
- Shows the empty state UX
- Clear call-to-action

---

### 3. Products List - With Data

**URL:** `http://localhost:3000/products` (after adding products)

**What to show:**
- Product grid with 3 columns (desktop)
- Each product card showing:
  - Product image or placeholder
  - Name and price
  - Description preview
  - Category badge
  - Stock status
  - Edit and Delete buttons
- Search bar at the top
- Category filter dropdown
- Pagination controls at bottom

**Screenshot notes:**
- Capture with at least 9 products to show pagination
- Shows the main dashboard view

---

### 4. Add Product Modal

**URL:** `http://localhost:3000/products` (click "Add Product")

**What to show:**
- Modal overlay
- Form with all fields:
  - Product Name
  - Description (textarea)
  - Price
  - Stock
  - Category (dropdown)
  - Image URL
- "Cancel" and "Create Product" buttons

**Screenshot notes:**
- Shows the form interface
- Demonstrates modal UI

---

### 5. Form Validation Errors

**URL:** `http://localhost:3000/products` (try submitting empty form)

**What to show:**
- Modal with form validation errors
- Red error messages under invalid fields
- Examples:
  - "Product name is required"
  - "Description must be at least 10 characters"
  - "Price must be greater than 0"

**Screenshot notes:**
- Shows validation in action
- Demonstrates error handling

---

### 6. Edit Product Modal

**URL:** `http://localhost:3000/products` (click "Edit" on a product)

**What to show:**
- Modal with "Edit Product" title
- Form pre-filled with existing product data
- "Cancel" and "Update Product" buttons

**Screenshot notes:**
- Shows edit functionality
- Data is pre-populated

---

### 7. Delete Confirmation Dialog

**URL:** `http://localhost:3000/products` (click "Delete" on a product)

**What to show:**
- Confirmation modal
- Warning icon
- Product name in bold
- "Are you sure?" message
- "Cancel" and "Delete" buttons

**Screenshot notes:**
- Shows delete confirmation UX
- Safety measure before deletion

---

### 8. Search Functionality

**URL:** `http://localhost:3000/products` (type in search bar)

**What to show:**
- Search bar with text entered
- Filtered results showing only matching products
- Products that match the search term

**Screenshot notes:**
- Demonstrates real-time search
- Shows filtered results

---

### 9. Category Filter

**URL:** `http://localhost:3000/products` (select a category)

**What to show:**
- Category dropdown with selection
- Products filtered by selected category
- Only products from that category visible

**Screenshot notes:**
- Shows category filtering
- Demonstrates filter functionality

---

### 10. Mobile Responsive View

**URL:** `http://localhost:3000/products` (resize browser or use device mode)

**What to show:**
- Products in single column (mobile)
- Responsive navigation
- Touch-friendly buttons
- Mobile-optimized layout

**Screenshot notes:**
- Demonstrates responsive design
- Mobile viewport (375px or similar)

---

### 11. Tablet View

**URL:** `http://localhost:3000/products` (tablet viewport)

**What to show:**
- Products in 2 columns
- Adjusted spacing
- Tablet-optimized layout

**Screenshot notes:**
- Demonstrates responsive design
- Tablet viewport (768px)

---

### 12. Pagination

**URL:** `http://localhost:3000/products` (with 10+ products)

**What to show:**
- Multiple page numbers
- Previous/Next buttons
- Current page highlighted
- 9 products per page

**Screenshot notes:**
- Shows pagination controls
- Page navigation UI

---

## Quick Start Guide for Screenshots

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Seed sample data** (if using the seed script):
   ```bash
   node scripts/seed-data.js
   ```

3. **Open browser:**
   - Navigate to `http://localhost:3000`

4. **Capture screenshots:**
   - Use browser's screenshot tool (F12 → Device Toolbar → Capture Screenshot)
   - Or use tools like:
     - **Windows:** Snipping Tool, Win + Shift + S
     - **Mac:** Cmd + Shift + 4
     - **Chrome Extension:** Full Page Screen Capture

5. **Organize screenshots:**
   - Create a `screenshots/` folder
   - Name files descriptively:
     - `01-landing-page.png`
     - `02-products-list.png`
     - `03-add-product-modal.png`
     - etc.

## Recommended Tools

### Screenshot Tools
- **Chrome DevTools:** Built-in device toolbar with screenshot
- **Snagit:** Professional screenshot and annotation
- **Lightshot:** Quick and easy screenshots
- **Flameshot:** Open-source screenshot tool

### Video Recording (Optional)
- **Loom:** Quick screen recording
- **OBS Studio:** Professional recording
- **QuickTime:** Mac built-in screen recording

## Adding Screenshots to README

Once captured, update the README.md:

```markdown
## Screenshots

### Landing Page
![Landing Page](screenshots/01-landing-page.png)

### Products Dashboard
![Products List](screenshots/02-products-list.png)

### Add Product
![Add Product](screenshots/03-add-product-modal.png)

<!-- Add more screenshots -->
```

## Notes

- Capture at standard resolutions (1920x1080 for desktop, 375x667 for mobile)
- Ensure text is readable
- Use actual data, not placeholder text
- Show the application in a real-world state
- Consider using different themes (if implemented)
- Annotate screenshots if needed to highlight features

---

**Tip:** You can also create a simple GIF showing the workflow (add → edit → delete product) using tools like ScreenToGif or LICEcap for a more dynamic demonstration!
