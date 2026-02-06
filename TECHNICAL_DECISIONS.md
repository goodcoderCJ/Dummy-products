# Technical Decisions & Architecture

## Overview

This document explains the key technical decisions made during the development of the Product Management Dashboard, including architecture choices, technology selections, and implementation patterns.

## Architecture Decisions

### 1. **Next.js 14 with App Router**

**Decision:** Use Next.js 14's App Router instead of Pages Router

**Rationale:**
- Modern React Server Components support
- Better performance with automatic code splitting
- Improved routing with layouts and nested routes
- Built-in loading and error states
- Future-proof architecture aligned with React's direction


### 2. **State Management with React Query (TanStack Query)**

**Decision:** Use React Query instead of Redux or Context API

**Rationale:**
- **Server State Specialization:** Designed specifically for server state management
- **Automatic Caching:** Reduces redundant API calls automatically
- **Background Refetching:** Keeps data fresh without user intervention
- **Loading/Error States:** Built-in state management reduces boilerplate
- **Optimistic Updates:** Better UX with instant feedback
- **Less Boilerplate:** Compared to Redux, much simpler setup



**Alternative Considered:**
- **Redux Toolkit:** More boilerplate, but better for complex client-side state
- **Context API:** Simpler but lacks caching, refetching, and optimizations

### 3. **Form Management with react-hook-form + Zod**

**Decision:** Combine react-hook-form with Zod for validation

**Rationale:**
- **Performance:** Uncontrolled components minimize re-renders
- **Type Safety:** Zod schemas provide runtime and compile-time type safety
- **Schema Reusability:** Can share validation logic across client/server
- **Better DX:** TypeScript inference from Zod schemas
- **Validation Timing:** Configurable validation (onChange, onBlur, onSubmit)

**Implementation Example:**
```typescript
const productSchema = z.object({
  name: z.string().min(1).max(100),
  price: z.coerce.number().min(0.01),
  // ... other fields
});

type ProductFormData = z.infer<typeof productSchema>;
```



**Alternative Considered:**
- **Formik:** More popular but heavier and less performant
- **Native HTML5 validation:** Limited customization and no TypeScript integration

### 4. **Styling with Tailwind CSS**

**Decision:** Use Tailwind CSS for styling

**Rationale:**
- **Rapid Development:** Utility classes speed up UI development
- **Consistency:** Design system built into the framework
- **No CSS Conflicts:** Scoped by default, no global CSS issues
- **Tree-shaking:** Only used classes included in production
- **Responsive Design:** Mobile-first utilities make responsiveness easy
- **Customization:** Easy to extend with custom design tokens


**Alternative Considered:**
- **CSS Modules:** More traditional but requires more files
- **Styled Components:** Runtime CSS-in-JS has performance implications
- **MUI:** Heavy bundle size and less customization freedom

### 5. **TypeScript Throughout**

**Decision:** Use TypeScript for all code

**Rationale:**
- **Type Safety:** Catch errors at compile time
- **Better IDE Support:** Autocomplete and refactoring
- **Self-Documenting:** Types serve as inline documentation
- **Easier Refactoring:** Confidence when changing code
- **Team Scalability:** Easier for new developers to understand codebase

**Configuration:**
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    // ... other strict options
  }
}
```

### 6. **Mock API with MockAPI.io**

**Decision:** Use MockAPI.io for backend instead of local mock/JSON server

**Rationale:**
- **Zero Setup:** No backend code needed for demonstration
- **RESTful API:** Standard REST endpoints match real-world APIs
- **Persistent Data:** Data persists across sessions
- **Easy Replacement:** API service layer abstracts the implementation
- **Real HTTP Calls:** Tests actual network layer

**Implementation:**
```typescript
// services/api.ts - Easy to swap providers
const API_BASE_URL = 'https://mockapi.io/...';
// Just change this URL for production
```

**Trade-offs:**
- Limited query capabilities (no advanced filtering)
- Potential rate limits
- Requires internet connection
- Client-side filtering needed for search

**Alternative Considered:**
- **JSON Server:** Local but requires running additional process
- **MSW (Mock Service Worker):** Great for tests but overkill for demo
- **Local State:** Too simple, doesn't test real API integration

## Component Architecture

### Component Organization

```
components/
├── ui/              # Generic reusable components
│   ├── Button.tsx
│   ├── Input.tsx
│   └── Modal.tsx
└── ProductModal.tsx # Feature-specific components
```

**Rationale:**
- **Separation of Concerns:** Generic vs. feature-specific components
- **Reusability:** UI components can be used across features
- **Testability:** Smaller, focused components easier to test
- **Maintainability:** Clear boundaries and responsibilities

### Design Patterns Used

#### 1. **Compound Components (Modal)**

```typescript
<Modal isOpen={isOpen} onClose={onClose} title="Edit Product">
  <form>{/* form content */}</form>
</Modal>
```

**Benefits:**
- Flexible composition
- Clear parent-child relationship
- Easy to extend

#### 2. **Controlled Components with Uncontrolled Forms**

```typescript
// Form is uncontrolled (react-hook-form)
// But inputs can be controlled for special cases
const { register } = useForm();
```

**Benefits:**
- Best of both worlds
- Performance with flexibility
- Easy integration with libraries

#### 3. **Custom Hooks (Implicit in React Query)**

```typescript
const { data, isLoading } = useQuery({
  queryKey: ['products', page],
  queryFn: () => getProducts({ page }),
});
```

**Benefits:**
- Logic reusability
- Cleaner components
- Easier testing

## Data Flow

### Query/Mutation Flow

```
Component → React Query → API Service → MockAPI
    ↓           ↓              ↓
  Cache    ←  Update    ←  Response
```

**Key Decisions:**
1. **Query Keys:** Structured for automatic cache invalidation
2. **Stale Time:** 1 minute to balance freshness vs. performance
3. **Retry Logic:** Default 3 retries for failed requests
4. **Optimistic Updates:** Considered but not implemented (complexity vs. benefit)

## Performance Optimizations

### 1. **Pagination**

- **Client-Side:** For demo with limited data
- **Server-Side Ready:** API structure supports server pagination
- **Page Size:** 9 items balances performance and UX

### 2. **Code Splitting**

- **Automatic:** Next.js handles route-based splitting
- **Dynamic Imports:** Could be added for modals if needed

### 3. **Image Optimization**

- **Next/Image:** Used where possible
- **External URLs:** Require domains whitelist in next.config

### 4. **Debouncing**

- **Search:** Could add debouncing for API-based search
- **Current:** Instant client-side filtering acceptable for demo

## Error Handling Strategy

### Layers of Error Handling

1. **API Layer:** Catches network/HTTP errors
   ```typescript
   try {
     const response = await api.get(...);
     return response.data;
   } catch {
     throw new Error('User-friendly message');
   }
   ```

2. **React Query Layer:** Provides error state
   ```typescript
   const { error, isError } = useQuery(...);
   ```

3. **Component Layer:** Displays user-friendly errors
   ```typescript
   {isError && <ErrorMessage onRetry={refetch} />}
   ```

4. **Form Layer:** Field-level validation errors
   ```typescript
   {errors.name && <span>{errors.name.message}</span>}
   ```

## Security Considerations

### Current Implementation

- **Input Validation:** Client and server-side (Zod schemas)
- **XSS Prevention:** React's built-in escaping
- **URL Validation:** Zod ensures valid image URLs

### Production Recommendations

- **Authentication:** Add JWT or session-based auth
- **Authorization:** Role-based access control (RBAC)
- **Rate Limiting:** Prevent API abuse
- **CORS:** Configure properly for production API
- **HTTPS:** Enforce secure connections
- **Input Sanitization:** Additional server-side validation
- **CSRF Protection:** For form submissions

## Testing Strategy (Recommended)

### Unit Tests
- **Components:** Test rendering and interactions
- **Utilities:** Test pure functions
- **Hooks:** Test custom hooks in isolation

### Integration Tests
- **User Flows:** Test complete user journeys
- **API Integration:** Test with MSW

### E2E Tests
- **Critical Paths:** Create, read, update, delete flows
- **Tools:** Playwright or Cypress

## Deployment Considerations

### Environment Variables

```env
NEXT_PUBLIC_API_URL=https://api.production.com
NEXT_PUBLIC_ENV=production
```

### Build Optimization

- **Output:** Standalone for containerization
- **Image Optimization:** Configure for CDN
- **Static Generation:** Could add ISR for product pages

### Hosting Options

1. **Vercel:** Zero-config, best for Next.js
2. **AWS Amplify:** Good for AWS ecosystem
3. **Docker + Any Cloud:** Maximum flexibility

## Future Improvements

### Short Term
- [ ] Add loading skeletons instead of spinners
- [ ] Implement optimistic updates for mutations
- [ ] Add toast notifications for success/error
- [ ] Debounce search input

### Medium Term
- [ ] Add unit tests (Vitest + React Testing Library)
- [ ] Implement error boundaries
- [ ] Add analytics tracking
- [ ] Implement real-time updates (WebSocket/SSE)

### Long Term
- [ ] Migrate to server actions for mutations
- [ ] Add full-text search with Algolia/ElasticSearch
- [ ] Implement advanced filtering and sorting
- [ ] Add internationalization (i18n)

## Lessons Learned

### What Went Well
- React Query simplified data fetching significantly
- TypeScript caught many bugs during development
- Tailwind enabled rapid UI iteration
- Component organization scaled well

### What Could Be Improved
- Initial build times could be faster with SWC
- Form type inference needed workaround (coercion)
- Image optimization limited with external URLs
- Mock API limitations required client-side filtering

### If Starting Again
- Consider tRPC for end-to-end type safety
- Implement design system tokens earlier
- Set up Storybook for component development
- Add E2E tests from the start

## Conclusion

This architecture balances modern best practices with practical constraints of a demonstration project. Each decision prioritizes:

1. **Developer Experience:** TypeScript, React Query, good tooling
2. **User Experience:** Fast, responsive, intuitive interface
3. **Maintainability:** Clean code, clear separation of concerns

