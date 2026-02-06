# Quick Start Guide

## Get Up and Running in 5 Minutes

### Step 1: Install Dependencies (2 minutes)

```bash
npm install
```

This will install all required packages:
- Next.js 14
- React Query
- React Hook Form
- Zod
- Axios
- Tailwind CSS

### Step 2: Start the Development Server (30 seconds)

```bash
npm run dev
```

The application will start at:
- **Primary:** http://localhost:3000
- **Alternate:** http://localhost:3001 (if 3000 is in use)

### Step 3: Open Your Browser (10 seconds)

Navigate to: **http://localhost:3000**

You'll see the landing page with a "View Products" button.

### Step 4: Start Using the App! (2 minutes)

1. **Click "View Products"** - Navigate to the dashboard
2. **Add Your First Product:**
   - Click the "Add Product" button
   - Fill in the form:
     - Name: "Test Product"
     - Description: "This is a test product for demo"
     - Price: 29.99
     - Stock: 100
     - Category: Select any category
     - Image URL: Leave blank or use: `https://via.placeholder.com/400`
   - Click "Create Product"

3. **Try Other Features:**
   - **Search:** Type "test" in the search bar
   - **Filter:** Select a category from the dropdown
   - **Edit:** Click "Edit" on your product
   - **Delete:** Click "Delete" and confirm

##  Optional: Seed Sample Data

Want to see the app with realistic data?

```bash
npm run seed
```

This adds 10 sample products with:
- Various categories (Electronics, Clothing, Books, etc.)
- Realistic names and descriptions
- Images from Unsplash
- Stock quantities

## What to Test

### Basic CRUD Operations
- [ ] Create a product
- [ ] View products list
- [ ] Edit a product
- [ ] Delete a product

### Search & Filter
- [ ] Search by product name
- [ ] Filter by category
- [ ] Use search + filter together

### Pagination
- [ ] Add 10+ products (or run seed script)
- [ ] Navigate between pages
- [ ] Check that each page shows 9 items

### Form Validation
- [ ] Try submitting empty form
- [ ] Enter invalid price (negative or 0)
- [ ] Enter too short description (< 10 chars)
- [ ] See real-time error messages

### Responsive Design
- [ ] Resize browser window
- [ ] Open developer tools (F12)
- [ ] Toggle device toolbar (Ctrl+Shift+M)
- [ ] Test mobile view (375px)
- [ ] Test tablet view (768px)

## Troubleshooting

### Port Already in Use

If port 3000 is busy:

```bash
# Next.js will automatically try 3001, 3002, etc.
# Or specify a port:
npm run dev -- -p 3002
```

### Module Not Found

Clear cache and reinstall:

```bash
rm -rf node_modules .next
npm install
npm run dev
```

### Build Errors

Check for TypeScript errors:

```bash
npm run build
```

Fix any reported issues before proceeding.

### API Not Working

The app uses MockAPI.io. If requests fail:

1. Check your internet connection
2. Verify the API URL in `services/api.ts`
3. Create your own MockAPI endpoint:
   - Go to [mockapi.io](https://mockapi.io)
   - Create a "products" resource
   - Update `API_BASE_URL` in `services/api.ts`

## Viewing on Mobile Device

### Option 1: Network Access

1. Find your computer's IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. Look for IPv4 address (e.g., 192.168.1.100)

3. On your mobile device, navigate to:
   ```
   http://[YOUR-IP]:3000
   ```

### Option 2: Browser DevTools

1. Open Chrome DevTools (F12)
2. Click "Toggle Device Toolbar" (Ctrl+Shift+M)
3. Select a device or enter custom dimensions

## Making Changes

### Update Colors

Edit `tailwind.config.js` or use Tailwind classes:

```tsx
// Change primary color from blue to purple
<Button className="bg-purple-600 hover:bg-purple-700">
```

### Add New Category

Edit `types/product.ts`:

```typescript
export type ProductCategory = 
  | "Electronics"
  | "Clothing"
  // Add new category
  | "Food & Beverage";
```

### Change Items Per Page

Edit `app/products/page.tsx`:

```typescript
const ITEMS_PER_PAGE = 12; // Change from 9 to 12
```

## Production Build

To create an optimized production build:

```bash
# Build the application
npm run build

# Start production server
npm run start
```

The production build:
- Minifies code
- Optimizes images
- Removes development code
- Enables caching

## Learning More

### Key Files to Understand

1. **`app/products/page.tsx`** - Main dashboard component
2. **`services/api.ts`** - API calls and data fetching
3. **`components/ProductModal.tsx`** - Form with validation
4. **`types/product.ts`** - TypeScript type definitions

### Recommended Reading Order

1. Read `README.md` - Setup and overview
2. Explore `app/products/page.tsx` - Main UI logic
3. Check `services/api.ts` - API integration
4. Review `components/ProductModal.tsx` - Form handling
5. Read `TECHNICAL_DECISIONS.md` - Architecture details

## Success Indicators

You're successful when you can:

- Create, edit, and delete products
- Search and filter products
- Navigate between pages
- See form validation in action
- View on mobile, tablet, and desktop

## Pro Tips

1. **Use Browser DevTools:**
   - Network tab to see API calls
   - React DevTools to inspect components
   - Console to check for errors

2. **Check React Query DevTools:**
   - Add React Query DevTools for development
   - See cache state and queries in action

3. **Explore the Code:**
   - Start with `app/products/page.tsx`
   - Follow imports to understand flow
   - Read inline comments for context

4. **Experiment:**
   - Change colors and layouts
   - Add new features
   - Break things and fix them

## Next Steps

After getting comfortable with the basics:

1. **Enhance Features:**
   - Add sorting (by price, date, name)
   - Implement bulk operations
   - Add product images upload

2. **Improve UX:**
   - Add toast notifications
   - Implement loading skeletons
   - Add animations and transitions

3. **Add Testing:**
   - Write unit tests for components
   - Add E2E tests with Playwright
   - Test API integration

4. **Deploy:**
   - Deploy to Vercel
   - Set up CI/CD
   - Add monitoring and analytics

##  Need Help?

If you encounter issues:

1. Check the console for errors
2. Review the documentation files
3. Verify all dependencies are installed
4. Try rebuilding: `npm run build`
5. Check the GitHub repository for updates


