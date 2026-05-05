# ExpenseTracker - Complete User Guide

## Getting Started

### First Time Setup

1. **Create an Account**
   - Click "Sign Up" on the login page
   - Enter email and password (minimum 6 characters)
   - Click "Register"
   - You're automatically logged in!

2. **Set Your Preferences**
   - Go to Settings (⚙️ icon)
   - Choose your currency (USD, EUR, GBP, INR, etc.)
   - Toggle dark mode if desired
   - Set notification preferences

3. **Start Tracking Expenses**
   - Click "Add Expense" 
   - Fill in the details
   - Your expense appears instantly on the dashboard

## Feature Guide

### Dashboard Overview

The main dashboard shows:
- **Quick Stats**: Total spent, budget remaining, expenses this month
- **Recent Expenses**: Last 5 transactions
- **Budget Progress**: Visual indicator of monthly spending
- **Monthly Trend**: Small chart showing spending pattern

### Adding Expenses

**Method 1: Manual Entry**
1. Click "Add Expense" in navigation
2. Fill in required fields:
   - **Merchant**: Where you spent (e.g., "Starbucks")
   - **Amount**: How much (e.g., "5.50")
   - **Category**: What type (Food, Transport, etc.)
   - **Date**: When (defaults to today)
   - **Notes**: Optional description
3. Click "Add Expense"
4. See instant update on dashboard

**Method 2: OCR Receipt Scanning**
1. Click "OCR Scanner" in navigation
2. Click or drag-and-drop a receipt image
3. Wait 1-3 seconds for processing
4. Review extracted data (merchant, amount, date)
5. Edit if needed
6. Click "Save Expense"
7. Automatically added to your expenses

### Managing Expenses

**View All Expenses**
- Click "All Expenses" in navigation
- See all transactions in a list
- Sort by date, amount, or category
- Search for specific merchants
- Click to view full details

**Edit an Expense**
- Click the expense in the list
- Or go to "All Expenses" and find it
- Click "Edit"
- Change any field
- Click "Update"
- Changes reflect immediately

**Delete an Expense**
- Click the expense
- Click "Delete"
- Confirm deletion
- Removed from all reports

### Analytics Dashboard

View comprehensive spending analysis:

**1. Monthly Trend Chart**
   - Shows spending for past 12 months
   - Line goes UP when you spend MORE
   - Line goes DOWN when you spend LESS
   - Hover to see exact amounts
   - Automatically updates as you add expenses

**2. Yearly Comparison**
   - Compare this year vs last year
   - See which months you spent more
   - Identify spending patterns
   - Plan future budgets

**3. Category Breakdown**
   - Pie chart showing spending by category
   - See which category costs most
   - Percentages and amounts shown
   - Click slice to filter expenses

**4. Daily Heatmap**
   - Calendar view of spending
   - Green = light spending
   - Yellow = moderate spending
   - Red = high spending
   - Spot high-spending days easily

**5. Analytics Metrics**
   - Average daily spending
   - Average weekly spending
   - Average monthly spending
   - Highest spending day
   - Category breakdown percentages
   - Month-over-month growth

### Budget Management

**Set Overall Monthly Budget**
1. Go to "Budgets"
2. Enter total monthly budget (e.g., $2000)
3. Click "Set Budget"
4. Progress bar shows spending vs limit
5. Alerts when you reach 80% and 100%

**Set Category Budgets**
1. Go to "Budgets"
2. Find "Category Budgets" section
3. Enter budget for each category:
   - Food: $300/month
   - Transport: $200/month
   - Entertainment: $150/month
4. Click "Add Category Budget"
5. Individual progress bars for each

**Budget Alerts**
- Yellow alert at 80% spent
- Red alert at 100% spent
- Notifications appear as toasts
- Alerts also shown on budget page

### OCR Receipt Scanning

**How to Scan Receipts**

1. **Upload Image**
   - Go to "OCR Scanner"
   - Click upload area or drag image
   - Supports JPG, PNG, PDF
   - Image processes locally (secure)

2. **Review Extracted Data**
   - Merchant name
   - Amount/total
   - Date (if visible)
   - Items list (if readable)
   - Confidence scores show accuracy

3. **Edit if Needed**
   - Click any field to edit
   - Correct OCR mistakes
   - Add missing information
   - Adjust amount if needed

4. **Save Expense**
   - Click "Save Expense"
   - Automatically categorizes
   - Appears in your expense list
   - Updates all charts

**Tips for Best Results**
- Ensure receipt is clearly visible
- Good lighting helps accuracy
- Align receipt straight in frame
- Full receipt visible (not cut off)
- Black text on white background works best

### Chatbot & LLM Integration Guide

**Important**: The chatbot in this app shows HOW to integrate an LLM, not an actual working chatbot.

**Using the Chatbot Interface**
1. Go to "Chatbot"
2. See the chat interface
3. View pre-configured sample responses
4. Clear conversation history anytime

**Training Your Own LLM**
This guide shows you how to:
1. Set up OpenAI API
2. Create fine-tuned model for expenses
3. Train on sample conversations
4. Test responses
5. Deploy in production

**Integration Steps (Detailed in Chatbot Page)**
1. Get API key from provider
2. Install SDK in your project
3. Create API client instance
4. Set up conversation context
5. Send user messages
6. Receive AI responses
7. Store conversation history
8. Handle errors gracefully

**Providers Supported**
- OpenAI GPT-4 / GPT-3.5
- Anthropic Claude
- Google Vertex AI
- Groq (fast inference)
- Mistral
- Many more...

### AWS Implementation Guide

**Overview**
This guide shows enterprise-level architecture. The current app is lightweight - here's how to scale to AWS:

**Components Explained**

1. **AWS Textract** (for OCR)
   - More accurate than local OCR
   - Handles complex receipts
   - Processes in seconds
   - Cost: $0.01 per page

2. **S3 Storage** (for files)
   - Store receipt images
   - CDN integration
   - Versioning support
   - Cost: $0.023 per GB

3. **Lambda Functions**
   - Process receipts automatically
   - Extract data with Textract
   - Trigger on S3 upload
   - Serverless (pay per use)

4. **Cognito** (for auth)
   - Enterprise authentication
   - Social login (Google, Facebook)
   - Multi-factor authentication
   - User groups and roles

5. **RDS PostgreSQL** (for database)
   - Reliable data storage
   - ACID transactions
   - Backups and recovery
   - Cost: $50-200/month

6. **DynamoDB** (alternative database)
   - Serverless database
   - Auto-scaling
   - Fast reads/writes
   - Cost: per request (cheaper at low volume)

**Deployment Guide**
See "AWS Guide" page for complete step-by-step instructions including:
- AWS account setup
- IAM permissions
- Service configuration
- Code deployment
- Security setup
- Cost optimization

### Settings & Preferences

**Account Settings**
- View your profile information
- Email address
- Join date
- Account status

**Currency Preference**
- Choose USD, EUR, GBP, INR, JPY, etc.
- All amounts display in selected currency
- Conversion rates for display (if needed)
- Change anytime

**Theme & Appearance**
- Light mode (clean white)
- Dark mode (easy on eyes)
- Auto-detect system preference
- Toggle in navigation

**Notifications**
- Budget alerts on/off
- Weekly summary on/off
- Daily reminder on/off
- Toast notifications on/off

**Privacy**
- Clear all data
- Delete account
- Export data as CSV
- GDPR compliance

### Help & Keyboard Shortcuts

**Getting Help**
1. Go to "Help" page
2. Browse common questions
3. Feature explanations
4. Integration guides

**Keyboard Shortcuts**
- `Ctrl/Cmd + A` - Add expense
- `Ctrl/Cmd + K` - Search
- `Ctrl/Cmd + ,` - Settings
- `Ctrl/Cmd + L` - Logout
- `?` - Show shortcuts

**Common Questions**

Q: Where is my data stored?
A: Locally in your browser (localStorage). No data sent anywhere.

Q: Can I access from multiple devices?
A: Currently no (localStorage is device-specific). Cloud sync coming soon.

Q: How do I backup my data?
A: Go to Settings, click "Export Data as CSV"

Q: Can I delete a specific expense?
A: Yes, click the expense and select "Delete"

Q: How do budgets work?
A: You set a limit, app tracks spending against it, alerts when you reach thresholds.

Q: Is OCR accurate?
A: Local OCR (Tesseract) is 85-95% accurate. Review before saving.

Q: How do I change my password?
A: Go to Settings > Security. Change password (coming soon in v2).

Q: Can I share expenses with others?
A: Not in current version. Planned for v2.

## Tips & Tricks

### Maximize Accuracy
- Enter expenses immediately while you remember
- Add detailed notes for context
- Use consistent merchant names
- Categorize carefully for better reports

### Optimize Budgeting
- Set realistic monthly budgets
- Review category budgets monthly
- Adjust based on spending patterns
- Plan for seasonal variations

### Make Analytics Useful
- Review monthly trends
- Compare year-over-year
- Identify spending patterns
- Set goals based on data
- Track progress toward goals

### OCR Best Practices
- Ensure good lighting when taking photo
- Keep receipt flat and straight
- Capture entire receipt
- Review extracted data carefully
- Edit before saving

### Theme & Display
- Use dark mode in evenings
- Use light mode during day
- Adjust based on preference
- Settings sync to all pages

## Troubleshooting

**Problem: Can't log in**
- Check email and password spelling
- Ensure account is registered
- Clear browser cache and try again
- Try incognito/private window

**Problem: Expenses not saving**
- Check internet connection
- Ensure all required fields filled
- Check browser console for errors
- Try refreshing page

**Problem: OCR not working**
- Ensure image is clear
- File size not too large
- Browser supports Tesseract.js
- Try different image

**Problem: Charts not updating**
- Wait a moment for chart to re-render
- Refresh page (F5)
- Check if data was saved
- Try different browser

**Problem: Dark mode not working**
- Clear localStorage
- Check browser supports dark mode
- Refresh and toggle again
- Check system dark mode setting

**Problem: Lost login after refresh**
- Check localStorage is enabled
- Check browser isn't clearing data
- Try logging in again
- Check cookies allowed

## Security & Privacy

### Data Security
- All data stored locally (no servers)
- No data leaves your device
- No third-party tracking
- Passwords never sent
- No cloud storage

### Best Practices
- Use strong password (12+ characters)
- Don't share browser/device
- Logout when finished
- Clear cache periodically
- Use HTTPS only

### Data Backup
- Export data regularly
- Store CSV backup safely
- Keep records for tax purposes
- Cloud backup (coming soon)

## Advanced Features

### Smart Suggestions
- App predicts expense categories
- Recognizes recurring patterns
- Suggests budget adjustments
- Identifies high-spending days

### Filtering & Search
- Filter by date range
- Filter by category
- Filter by amount range
- Search by merchant name
- Combine multiple filters

### Reports & Export
- Monthly summary report
- Yearly comparison report
- Category breakdown report
- PDF export
- CSV export for spreadsheets

### Tags & Notes
- Add custom tags to expenses
- Detailed notes per expense
- Search by tags
- Tag-based analytics

## Next Steps

1. **Create first expense** - Start tracking today
2. **Set monthly budget** - Control spending
3. **Review analytics** - Understand patterns
4. **Try OCR scanner** - Quick expense entry
5. **Explore all features** - Master the app
6. **Read AWS guide** - Plan enterprise deployment
7. **Setup LLM** - Follow chatbot guide

## Feedback & Support

- Found a bug? Check console for errors
- Have suggestions? Ideas for improvements?
- This is a demo app built with v0
- Ready to deploy? Export to GitHub or Vercel

---

**Happy expense tracking! 💰**
