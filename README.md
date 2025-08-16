# Mini Issue Tracker

A modern, responsive issue tracking application built with Angular 19 and TypeScript, featuring a clean architecture with signals-based state management.

## 🚀 Quick Start
 npm run dev

To run this project, you need to start **two servers**:

### 1. Start Both Servers (Recommended)
```bash
npm run dev
```
This command starts both servers simultaneously:
- **Angular App**: http://localhost:4200
- **Mock API Server**: http://localhost:3000

### 2. Start Servers Separately
If you prefer to run them in separate terminals:

**Terminal 1 - Mock API Server:**
```bash
npm run serve:api
```
- Runs on: http://localhost:3000
- Provides mock data for the application

**Terminal 2 - Angular Development Server:**
```bash
npm start
```
- Runs on: http://localhost:4200
- Serves the Angular application

### 3. Access the Application
Once both servers are running:
- Open your browser and navigate to: **http://localhost:4200**
- The Angular app will automatically communicate with the mock API on port 3000

---

## 🚀 Features

### Core Functionality
- **Issue Management**: Create, read, update, and delete issues
- **Advanced Filtering**: Search by title/description, filter by status, priority, and assignee
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Real-time Updates**: Instant filter refresh and debounced search (300ms)

### UI/UX Features
- **Responsive Layouts**:
  - Mobile (≤600px): Stacked cards
  - Tablet (600-1024px): Two-column grid
  - Desktop (≥1024px): Table view
- **Status Indicators**: Color-coded chips for todo, in-progress, and done
- **Priority Badges**: Visual priority levels (low, medium, high)
- **Statistics Dashboard**: Real-time issue counts and progress tracking

### Accessibility Features
- ARIA labels for all interactive elements
- Keyboard navigation support
- Focus management and visible focus outlines
- Screen reader friendly error messages
- WCAG 2.1 compliant color contrast ratios

## 🛠️ Technology Stack

- **Frontend**: Angular 19 with standalone components
- **State Management**: Angular Signals for reactive state
- **Styling**: CSS with CSS custom properties
- **Mock API**: json-server with realistic sample data
- **Build Tool**: Angular CLI with proxy configuration

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── api/           # API services
│   │   ├── models/        # TypeScript interfaces
│   │   └── state/         # Signals-based store
│   ├── features/
│   │   └── issues/
│   │       ├── list/      # Issue list component
│   │       ├── details/   # Issue details component
│   │       └── form/      # Issue form component
│   ├── shared/
│   │   └── ui/           # Reusable UI components
│   ├── app.routes.ts     # Application routing
│   └── app.config.ts     # App configuration
├── styles.scss           # Global styles
└── main.ts              # Application entry point
```

## 📋 Prerequisites & Installation

### Prerequisites
- Node.js 18+ and npm
- Angular CLI 19+

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mini-issue-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Alternative Commands

- **Start only the Angular app**: `npm start`
- **Start only the mock API**: `npm run serve:api`
- **Build for production**: `npm run build`

## 📊 Mock API

The application uses json-server to provide a realistic mock API with 30 sample issues.

### Available Endpoints
- `GET /api/issues` - List all issues with filtering
- `GET /api/issues/:id` - Get single issue
- `POST /api/issues` - Create new issue
- `PATCH /api/issues/:id` - Update issue
- `DELETE /api/issues/:id` - Delete issue

### Query Parameters
- `q` - Search query (debounced)
- `status` - Filter by status (todo, in_progress, done)
- `priority` - Filter by priority (low, medium, high)
- `assignee` - Filter by assignee name
- `_page` & `_limit` - Pagination support
- `_sort` & `_order` - Sorting support

## 🎨 Design Decisions

### Architecture
- **Standalone Components**: Modern Angular approach for better tree-shaking
- **Signals-based State**: Reactive state management without external libraries
- **Feature-based Structure**: Clear separation of concerns and modularity
- **Service Layer**: Clean API abstraction with proper error handling

### UI/UX Design
- **Mobile-First**: Responsive design starting from mobile breakpoints
- **Consistent Spacing**: 8px grid system for consistent layouts
- **Color System**: Semantic color palette with proper contrast ratios
- **Typography Scale**: Hierarchical text sizing for better readability

### Performance
- **Debounced Search**: 300ms delay to reduce API calls
- **Lazy Loading**: Components loaded only when needed
- **Efficient Filtering**: Client-side filtering for instant feedback
- **Optimized Rendering**: Angular signals for minimal re-renders

## 🔧 Configuration

### Proxy Configuration
The app uses a proxy configuration (`proxy.conf.json`) to forward API requests to the mock server:

```json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false,
    "pathRewrite": { "^/api": "" },
    "changeOrigin": true
  }
}
```

### Environment Variables
No environment variables are required for development. The mock API runs locally with sample data.

## 🧪 Testing

The project includes basic testing setup with Jasmine and Karma. Run tests with:

```bash
npm test
```

## 📱 Responsive Breakpoints

- **Mobile**: ≤600px - Stacked card layout
- **Tablet**: 600-1024px - Two-column grid layout  
- **Desktop**: ≥1024px - Table layout with full details

## ♿ Accessibility Features

- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard support for all interactions
- **Focus Management**: Visible focus indicators and logical tab order
- **Error Handling**: Accessible error messages with `aria-live`
- **Color Contrast**: WCAG 2.1 AA compliant color ratios

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The built application will be in the `dist/` folder, ready for deployment to any static hosting service.

### Environment Considerations
- Update API endpoints for production
- Configure CORS settings on the backend
- Set up proper error logging and monitoring

## 🔮 Future Enhancements

### Planned Features
- **Pagination**: Server-side pagination for large datasets
- **URL State Persistence**: Save filters and search in URL
- **Kanban View**: Drag-and-drop board layout
- **Advanced Filtering**: Date ranges, custom fields
- **Export Functionality**: CSV, JSON export options

### Technical Improvements
- **Unit Tests**: Comprehensive component and service testing
- **E2E Tests**: End-to-end testing with Playwright
- **Performance Monitoring**: Bundle analysis and optimization
- **PWA Support**: Service worker and offline capabilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is created for assessment purposes. Please refer to the project requirements for usage guidelines.

## 📞 Support

For questions or issues, please contact the development team or refer to the project documentation.

---

**Built with ❤️ using Angular 19 and modern web technologies**
