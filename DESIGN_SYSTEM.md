# Orby Fintech App - Design System

A complete mobile-first fintech design system and application built with React, TypeScript, and Tailwind CSS.

## Overview

Orby is a modern fintech application featuring a comprehensive design system with reusable components, consistent styling, and a focus on usability and clarity.

## Design Tokens

### Colors

- **Primary**: `#2D6CDF` - Main brand color for primary actions
- **Secondary**: `#6C63FF` - Secondary brand color for variety
- **Accent**: `#00C48C` - Success states and positive actions
- **Background**: `#F5F7FB` - Main background color
- **Border**: `#E0E3EB` - Borders and dividers
- **Muted**: `#717182` - Secondary text

### Typography

- **Font Family**: Inter (Google Fonts)
- **H1**: 24px, Semibold (600)
- **Body**: 16px, Regular (400)
- **Scale**: Uses 8pt grid system

### Spacing

Follows an 8pt grid system:
- 8px (0.5rem)
- 16px (1rem)
- 24px (1.5rem)
- 32px (2rem)
- 48px (3rem)

### Border Radius

- Cards: 16px
- Buttons: 12px
- Inputs: 12px
- Icons: 12px

## Components

### Button

Three variants available:
- **Primary**: Main call-to-action buttons
- **Secondary**: Alternative actions
- **Outline**: Tertiary actions

States:
- Default
- Hover
- Disabled

Usage:
```tsx
<Button variant="primary" fullWidth>Sign In</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="outline">Learn More</Button>
```

### Input

States:
- Default
- Focus (blue ring)
- Error (red border)
- Disabled

Features:
- Label support
- Helper text
- Error messages
- Icon support

Usage:
```tsx
<Input
  label="Email"
  placeholder="your@email.com"
  error="Invalid email"
/>
```

### Card

Padding options:
- Small (16px)
- Medium (24px) - Default
- Large (32px)

Usage:
```tsx
<Card padding="md">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

### Progress Bar

Colors:
- Primary
- Secondary
- Accent

Features:
- Label
- Percentage display
- Smooth animations

Usage:
```tsx
<ProgressBar
  value={75}
  max={100}
  color="accent"
  label="Savings Goal"
  showPercentage
/>
```

### Bottom Navigation

Fixed bottom navigation with 4 items:
- Home (Dashboard)
- Cards
- Transactions
- Profile

Auto-highlights active route

### App Layout

Wrapper component that includes:
- Logo header
- Main content area
- Optional bottom navigation
- Mobile-constrained (375px max-width)

## Screens

### 1. Login
- Email and password inputs
- Link to password recovery
- Link to sign up
- Clean, focused design

### 2. Sign Up
- Full name, email, phone, password fields
- Confirm password validation
- Link back to login

### 3. Password Recovery
- Email input for reset link
- Success confirmation screen
- Back to login flow

### 4. Dashboard
- Balance card with show/hide toggle
- Savings progress tracker
- Quick actions
- Recent transactions list

### 5. Actions
- 6 action cards (PIX, Transfer, Pay Bill, etc.)
- Recent contacts list
- Grid layout for actions

### 6. Credit Cards
- Visual card display with gradients
- Show/hide card details
- Usage progress bar
- Lock and details buttons
- Multiple cards support

### 7. Transactions
- Income/Expense summary cards
- Filter tabs (All, Income, Expense)
- Transaction list with icons
- Category labels

### 8. Profile
- Profile header card with avatar
- Editable form fields:
  - Full name
  - Email
  - CPF
  - Birth date
- Edit/Save mode toggle
- Additional settings options
- Logout button

## Routes

- `/` - Login
- `/signup` - Sign Up
- `/password-recovery` - Password Recovery
- `/dashboard` - Dashboard (requires auth)
- `/actions` - Transfer & Payments
- `/cards` - Credit Cards List
- `/transactions` - Transactions List
- `/profile` - User Profile
- `/design-system` - Design System Showcase

## Mobile Specifications

- **Width**: 375px (iPhone SE/modern mobile standard)
- **Grid System**: 8pt
- **Spacing**: Consistent 24px horizontal padding
- **Touch Targets**: Minimum 44px height for buttons
- **Safe Areas**: Bottom navigation considers safe areas

## Usage

### Installing Dependencies

Already includes:
- React Router for navigation
- Lucide React for icons
- Tailwind CSS v4 for styling

### Running the App

The app starts on the login screen (`/`) and allows navigation through all screens.

### Customizing

All design tokens are defined in `/src/styles/theme.css`. Update color values there to rebrand the entire application.

## Best Practices

1. **Consistency**: Always use design system components
2. **8pt Grid**: All spacing should be multiples of 8
3. **Accessibility**: Maintain color contrast ratios
4. **Mobile First**: Design for 375px width primarily
5. **Touch Targets**: Keep minimum 44px for interactive elements
6. **Loading States**: Consider adding loading states for actions
7. **Error Handling**: Provide clear error messages

## Future Enhancements

- Dark mode support
- Animation library integration
- Form validation
- API integration
- Biometric authentication
- Push notifications
- Transaction filters and search
- Budget tracking
- Investment features
