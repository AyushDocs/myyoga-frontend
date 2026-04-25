# MyYoga Component Library

This document outlines the architecture, usage, and design principles of the MyYoga component library.

## Architecture
Our component library follows the **Atomic Design** philosophy, focusing on highly reusable, stateless atoms that are composed into complex organisms. 

### Design Principles
- **Stateless by Default**: Components focus on presentation; state is lifted or managed via hooks.
- **Type Safety**: Every component has a dedicated TypeScript interface for its props.
- **Accessibility**: Built-in ARIA support and keyboard navigation.
- **Consistent Styling**: Leverages Tailwind CSS 4 and global design tokens defined in `globals.css`.

---

## Atoms

### Button
Highly customizable button with loading states and variants.
- **Props**: `variant` ('primary'|'secondary'|'danger'), `size` ('sm'|'md'|'lg'), `loading`, `disabled`.
- **Usage**:
  ```tsx
  <Button variant="primary" loading={isSubmitting}>Sign In</Button>
  ```

### Card
The primary container for content blocks, supporting "glassmorphism" out of the box.
- **Props**: `as` (HTML tag), `className`.
- **Usage**:
  ```tsx
  <Card as="article" className="glass">Content here</Card>
  ```

### Input
Standardized form input with integrated error state handling.
- **Props**: `label`, `error`, `required`, plus all standard HTML input props.
- **Usage**:
  ```tsx
  <Input label="Email" error={errors.email} required {...register('email')} />
  ```

## Organisms

### ZenAssistant
A proactive, agentic sidebar that polls for booking suggestions.
- **Features**: Auto-polling, suggestion-specific actions (reschedule/book).

### AiCoachView
A complex view integrating TensorFlow.js and React Three Fiber.
- **Features**: Live camera feed, skeletal overlay, 3D Guru model synchronization.

---

## Accessibility Compliance (WCAG 2.1 AA)
- **Keyboard Navigation**: All interactive elements are reachable via `Tab` and have visible focus states.
- **Screen Readers**: Used semantic HTML (`<nav>`, `<article>`, `<header>`, `<footer>`) and ARIA labels where text is not descriptive enough.
- **Color Contrast**: All text-to-background ratios exceed 4.5:1.

## Performance Optimization
- **Code Splitting**: Heavy components like `AiCoachView` are dynamically imported using Next.js `dynamic`.
- **Image Optimization**: All imagery uses the Next.js `Image` component (planned) or optimized CSS backgrounds.
