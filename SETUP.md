# Currency Converter Setup Instructions

# Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** (optional)
- **Git** (for cloning the repository)

# Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd currency-converter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   Or if using yarn:
   ```bash
   yarn install
   ```

## Running the Project

### Development Server

To start the development server with hot-reload:

```bash
npm start
```

Or using Angular CLI directly:
```bash
ng serve
```

The application will be available at `http://localhost:4200/`

# Unit Tests

To run unit tests with Karma:

```bash
npm test
```

This will launch the test runner and execute all unit tests in the project.

# Test Coverage

For coverage reports, you can modify the test command or use Karma coverage configuration.

# Project Structure

```
currency-converter/
├── src/
│   ├── app/
│   │   ├── core/          # Core services and models
│   │   ├── features/      # Feature modules
│   │   ├── store/         # NgRx store (actions, reducers, effects)
│   │   └── app.component  # Root component
│   ├── environments/      # Environment configurations
│   └── styles.css         # Global styles
├── public/                # Static assets
└── angular.json          # Angular CLI configuration
```

# Technology Stack

- **Angular 19** - Frontend framework
- **NgRx** - State management (Store, Effects, DevTools)
- **Bootstrap 5** - UI framework

## Common Issues

### Port Already in Use

If port 4200 is already in use, you can specify a different port:

```bash
ng serve --port 4300
```

