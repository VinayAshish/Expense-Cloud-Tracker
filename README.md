# ExpenseTracker - Smart Expense Management System

A stunning, fully-functional expense tracking website built with Next.js 16, featuring OCR receipt scanning, dynamic analytics, and intelligent budgeting.

## Features

### Core Functionality
- **Complete Authentication**: Secure login/register/logout with persistent sessions
- **Expense Management**: Add, edit, delete, and view all expenses with real-time updates
- **Dynamic Analytics Dashboard**: Charts that rise and fall based on actual expense data
  - Monthly spending trends
  - Yearly comparisons
  - Category breakdowns
  - Daily spending heatmaps
  - Real-time metrics

### OCR Receipt Scanning
- Upload receipt images and automatically extract:
  - Merchant name
  - Amount
  - Date
  - Category suggestions
- Powered by Tesseract.js (local processing, no cloud services)
- Manual editing before saving

### Budget Management
- Set monthly budget
- Create category-specific budgets
- Real-time progress tracking
- Automated alerts at 80% and 100%

### Chatbot Interface & Guide
- Beautiful chat UI with message bubbles
- Comprehensive integration guides for:
  - OpenAI API
  - Anthropic Claude
  - Groq
  - Other LLM providers
- Training guides (no actual LLM calls - guides only)
- Sample prompts and best practices

### AWS Implementation Guide
- Educational page with step-by-step guides for:
  - AWS Textract (OCR)
  - S3 (file storage)
  - Lambda (processing)
  - Cognito (authentication)
  - RDS/DynamoDB (databases)
- Architecture diagrams
- Code snippets
- Deployment instructions

### Advanced Features
- Smart expense suggestions based on patterns
- Recurring expense management
- Merchant management and tracking
- Tags and notes on expenses
- CSV/PDF export functionality
- Advanced filtering and search
- Dark mode toggle
- Responsive design
- PWA support (offline capability)

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Charts**: Recharts
- **Animations**: Framer Motion
- **OCR**: Tesseract.js
- **Date Handling**: date-fns
- **Icons**: Lucide React

## Installation & Setup

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open browser
# Navigate to http://localhost:3001
```

### Build for Production

```bash
# Build
pnpm build

# Start production server
pnpm start
```

## Usage

### 1. Authentication
- Navigate to `/login` to sign in
- New users can register at `/register`
- Credentials are stored locally (localStorage)

### 2. Adding Expenses
- Click "Add Expense" on the dashboard
- Fill in description, amount, category, and date
- Optionally add notes
- Submit to save

### 3. OCR Receipt Scanning
- Go to the "Scan Receipt" section
- Upload an image of a receipt
- Review extracted data (merchant, amount, date)
- Confirm and save as new expense

### 4. Viewing Analytics
- Visit the "Analytics" page
- View dynamic charts that update with your expenses
- See monthly trends and yearly comparisons
- Check category breakdowns

### 5. Setting Budgets
- Go to "Budgets" section
- Set monthly budget limit
- Create category-specific budgets
- Monitor progress with visual indicators

### 6. Using the Chatbot
- Visit "Chatbot" section
- See the training guides for integrating with LLMs
- Learn how to connect to OpenAI, Claude, or other providers
- Review code snippets and best practices

### 7. AWS Implementation Guide
- Navigate to "AWS Guide" section
- Find detailed documentation for each service
- Follow step-by-step integration instructions
- Review code examples and architecture diagrams

## Data Persistence

All data is stored locally in the browser's localStorage:
- User authentication tokens
- Expense records
- Budget settings
- User preferences

**Note**: This is suitable for personal use and demos. For production, implement a proper backend database.

## Project Structure

```
app/
  ├── layout.tsx              # Root layout
  ├── page.tsx                # Home redirect
  ├── login/                  # Login page
  ├── register/               # Register page
  └── dashboard/
      ├── page.tsx            # Main dashboard
      ├── add-expense/        # Add expense page
      ├── edit-expense/[id]/  # Edit expense page
      ├── expenses/           # View all expenses
      ├── analytics/          # Analytics dashboard
      ├── ocr/                # OCR scanner
      ├── budgets/            # Budget management
      ├── chatbot/            # Chatbot & guides
      ├── aws-guide/          # AWS implementation guide
      └── settings/           # Settings page

lib/
  ├── store.ts                # Zustand store
  ├── toast.ts                # Toast notifications

components/
  ├── dashboard-nav.tsx       # Navigation
  ├── protected-route.tsx     # Auth guard
  ├── expense-list.tsx        # Expense list component
  ├── budget-progress.tsx     # Budget progress bar
  ├── modal.tsx               # Modal dialog
  ├── toast.tsx               # Toast notification
  ├── toast-provider.tsx      # Toast provider
  └── skeleton.tsx            # Loading skeletons
```

## Key Features Implementation

### Dynamic Analytics
Graphs automatically update as expenses are added/removed:
- Uses Recharts for smooth animations
- Real-time data recalculation
- Multiple chart types (line, bar, pie, heatmap)

### OCR Processing
- Tesseract.js runs locally in the browser
- No server calls or cloud services
- Instant results with confidence scores
- User can edit before saving

### Authentication Flow
- Login/Register with validation
- Session persistence in localStorage
- Protected routes redirect to login
- Logout clears session

### Budget Alerts
- Automatic notifications at 80% and 100%
- Visual progress indicators
- Category-specific tracking

## Troubleshooting

### Dev Server Won't Start
```bash
# Clear node_modules and reinstall
rm -rf node_modules
pnpm install
pnpm dev
```

### Expenses Not Saving
- Check browser's localStorage settings
- Ensure cookies/storage are not disabled
- Try clearing cache and reloading

### OCR Not Working
- Ensure image is clear and readable
- Try uploading a different image
- Check browser console for errors

### Graphs Not Updating
- Add new expenses to see real-time updates
- Check that data is being saved (open DevTools)
- Refresh page to reload

## Performance Tips

- Use the filters to reduce rendered expenses
- Close unused tabs to free up memory
- Clear completed/old expenses periodically
- Use dark mode for better battery life

## Privacy & Security

- All data stored locally in browser
- No data sent to external servers
- No analytics or tracking
- Safe to use with sensitive financial information

## Future Enhancements

- Backend database integration
- Real LLM chatbot implementation
- Actual AWS service integration
- Multi-device synchronization
- Advanced reporting
- Mobile app version
- Data export/import

## Support

For issues or questions, refer to the documentation sections within the app or check the AWS Implementation Guide for technical details.

---

**Built with ❤️ using Next.js, Tailwind CSS, and modern web technologies.**
