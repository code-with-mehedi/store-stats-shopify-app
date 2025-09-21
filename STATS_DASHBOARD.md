# Store Statistics Dashboard

A modern, responsive Shopify app that displays key store metrics in a beautiful static dashboard interface.

## Features

### 📊 Key Metrics Display (Static Mock Data)
- **Total Products**: Shows mock count of 1,247 products
- **Total Orders**: Displays mock count of 3,892 orders
- **Total Customers**: Shows mock count of 2,156 customers
- **Total Pages**: Displays mock count of 24 pages
- **Total Articles**: Shows mock count of 156 articles
- **Total Sales**: Displays mock sales amount of $89,432.50

### 🎨 Modern Design
- Clean, minimal interface using Shopify Polaris components
- Responsive grid layout that adapts to different screen sizes
- Color-coded stat cards with appropriate icons
- Hover effects and smooth transitions
- Gradient header with professional styling

### 🚀 Quick Actions
- Direct links to manage products, orders, and customers
- Seamless integration with Shopify admin interface

## Technical Implementation

### Static Design
The app displays static mock data without requiring any API calls:
- No GraphQL queries or data fetching
- No database connections required
- Simple, fast-loading interface
- Perfect for demonstration and prototyping

### No Required Permissions
Since this is a static design, no special Shopify API scopes are required:
- Uses default `write_products` scope
- No data fetching means no permission issues
- Ready to run immediately

## File Structure

```
app/
├── routes/
│   └── app._index.tsx          # Main dashboard component
│   └── app._index/
│       └── styles.css          # Custom styling
└── shopify.server.ts           # Shopify authentication
```

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure App**:
   Update `shopify.app.toml` with your app configuration and ensure proper scopes are set.

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Access Dashboard**:
   Navigate to your app in the Shopify admin to view the statistics dashboard.

## Customization

### Adding New Metrics
1. Add a new stat card to the `statCards` array in `app/routes/app._index.tsx`
2. Choose an appropriate Polaris icon and mock value
3. The static design makes it easy to add new metrics without API complexity

### Styling
The dashboard uses custom CSS classes for enhanced styling:
- `.stats-grid`: Responsive grid layout
- `.stat-card`: Individual stat card styling
- `.overview-header`: Header with gradient background
- `.quick-actions`: Quick action buttons styling

## Performance Considerations

- Static design means instant loading with no API calls
- No server-side data processing required
- Responsive design ensures good performance on all devices
- Lightweight and fast for demonstration purposes

## Browser Support

The dashboard is built with modern web standards and supports:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is part of a Shopify app template and follows Shopify's development guidelines.
