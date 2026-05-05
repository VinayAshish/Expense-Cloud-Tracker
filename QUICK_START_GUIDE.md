# Expense Tracker - Quick Start Guide

## Overview

This guide provides a fast-track implementation path to add AWS services, OCR enhancements, chatbot training, and calendar features to your expense tracker.

---

## 🎯 What You Get

✅ **AWS Integration** - Cognito auth, RDS/DynamoDB database, S3 storage  
✅ **Enhanced OCR** - AWS Textract with multi-item bill analysis  
✅ **AI Chatbot** - LLM-powered expense assistant with training examples  
✅ **Calendar Features** - Date-based expense tracking and quick-add  
✅ **Voice Input** - Speak expenses to the chatbot  

---

## 📋 Documentation Files Created

### 1. **AWS_INTEGRATION_GUIDE.md** (402 lines)
Complete AWS setup guide including:
- Cognito authentication setup
- RDS PostgreSQL or DynamoDB configuration
- AWS Textract for OCR
- S3 for receipt storage
- Implementation timeline (6 weeks)
- Cost estimation
- Security best practices

**When to read:** When setting up AWS services

### 2. **CHATBOT_TRAINING_GUIDE.txt** (572 lines)
Detailed chatbot LLM training guide including:
- LLM provider comparison (OpenAI, Claude, Groq)
- Installation and setup instructions
- System prompt design
- Few-shot training examples
- Fine-tuning guide
- Cost optimization strategies
- Production deployment checklist
- FAQ

**When to read:** When implementing the chatbot

### 3. **FILES_TO_MODIFY.txt** (719 lines)
Detailed file-by-file modification guide including:
- Exact files to change with line numbers
- Current code locations
- New code implementations
- 25+ file changes mapped out
- Priority levels (HIGH/MEDIUM)
- Effort estimates for each file
- Implementation order (Week 1-6)

**When to read:** Before starting implementation

---

## 🚀 Quick Implementation Checklist

### Phase 1: Setup (1-2 days)
- [ ] Create AWS Account at https://aws.amazon.com
- [ ] Create Cognito User Pool
- [ ] Create RDS PostgreSQL database (or DynamoDB tables)
- [ ] Get OpenAI API key at https://platform.openai.com/api-keys
- [ ] Run: `npm install aws-amplify @aws-sdk/client-textract ai @ai-sdk/openai`

### Phase 2: Authentication (1-2 days)
- [ ] Follow AWS_INTEGRATION_GUIDE.md → Authentication Setup
- [ ] Update `app/login/page.tsx` with Cognito
- [ ] Update `app/register/page.tsx` with Cognito
- [ ] Test login/register flow

### Phase 3: Database (2-3 days)
- [ ] Create PostgreSQL tables using SQL from guide
- [ ] Create API routes: `/api/expenses`, `/api/budgets`
- [ ] Update `lib/store.ts` to call APIs
- [ ] Test expense CRUD operations

### Phase 4: OCR Enhancement (2-3 days)
- [ ] Create `/api/ocr/analyze.ts` with Textract
- [ ] Update `app/dashboard/ocr/page.tsx`
- [ ] Test with sample receipts

### Phase 5: Chatbot (2-3 days)
- [ ] Create `/api/chat/expense-assistant.ts`
- [ ] Update `app/dashboard/chatbot/page.tsx`
- [ ] Add training examples from guide
- [ ] Test chat interactions

### Phase 6: Calendar & Features (2-3 days)
- [ ] Create `components/expense-calendar.tsx`
- [ ] Add calendar to dashboard
- [ ] Create quick-add component
- [ ] Add chatbot expense detection

### Phase 7: Testing & Deployment (1-2 days)
- [ ] Full system testing
- [ ] Security review
- [ ] Deploy to AWS/Vercel
- [ ] Monitor costs

---

## 📁 File Directory Structure

After implementation, your project will have this structure:

```
/vercel/share/v0-project/
├── app/
│   ├── api/                          # NEW API routes
│   │   ├── expenses/
│   │   │   ├── route.ts              # GET/POST/PUT/DELETE expenses
│   │   │   └── quick-add.ts          # Quick add endpoint
│   │   ├── budgets/
│   │   │   └── route.ts              # Budget CRUD
│   │   ├── users/
│   │   │   └── profile.ts            # User profile
│   │   ├── ocr/
│   │   │   ├── analyze.ts            # Textract integration
│   │   │   └── validate.ts           # OCR validation
│   │   ├── chat/
│   │   │   ├── expense-assistant.ts  # Main chatbot endpoint
│   │   │   └── extract-expense.ts    # Expense extraction
│   │   └── upload/
│   │       └── receipt.ts            # S3 upload endpoint
│   ├── login/
│   │   └── page.tsx                  # UPDATED: Cognito auth
│   ├── register/
│   │   └── page.tsx                  # UPDATED: Cognito signup
│   ├── dashboard/
│   │   ├── page.tsx                  # UPDATED: Add calendar
│   │   ├── ocr/
│   │   │   └── page.tsx              # UPDATED: Textract integration
│   │   ├── chatbot/
│   │   │   └── page.tsx              # UPDATED: LLM integration
│   │   ├── add-expense/
│   │   │   └── page.tsx              # UPDATED: Calendar & quick-add
│   │   └── expenses-by-date/
│   │       └── page.tsx              # NEW: Date-based view
│   ├── layout.tsx                    # UPDATED: Amplify config
│   └── globals.css
├── components/
│   ├── expense-calendar.tsx          # NEW: Calendar widget
│   ├── quick-add-expense.tsx         # NEW: Quick add form
│   ├── protected-route.tsx           # UPDATED: Cognito check
│   └── ui/
├── lib/
│   ├── store.ts                      # UPDATED: API integration
│   ├── aws-config.ts                 # NEW: AWS utilities
│   ├── api-client.ts                 # NEW: API wrapper
│   ├── db.ts                         # NEW: Database connection
│   ├── ocr-parser.ts                 # NEW: OCR utilities
│   ├── chatbot-training.ts           # NEW: LLM training examples
│   ├── chatbot-analytics.ts          # NEW: Analytics tracking
│   ├── expense-extractor.ts          # NEW: NLP for expenses
│   └── utils.ts
├── middleware.ts                     # NEW: Route protection
├── .env.local                        # UPDATED: AWS variables
├── package.json                      # UPDATED: Dependencies
│
├── AWS_INTEGRATION_GUIDE.md          # NEW: AWS setup guide
├── CHATBOT_TRAINING_GUIDE.txt        # NEW: LLM training guide
├── FILES_TO_MODIFY.txt               # NEW: File modification map
└── QUICK_START_GUIDE.md              # This file
```

---

## 🔑 Essential Environment Variables

Create `.env.local` with these variables:

```bash
# AWS Services
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_COGNITO_USER_POOL_ID=us-east-1_xxxxx
NEXT_PUBLIC_COGNITO_CLIENT_ID=xxxxx
NEXT_PUBLIC_COGNITO_IDENTITY_POOL_ID=xxxxx
AWS_ACCESS_KEY_ID=xxxxx
AWS_SECRET_ACCESS_KEY=xxxxx

# Database
DATABASE_URL=postgresql://user:password@host:5432/expense_tracker

# LLM
OPENAI_API_KEY=sk-xxxxx

# S3 Storage
NEXT_PUBLIC_S3_BUCKET_NAME=expense-tracker-receipts
NEXT_PUBLIC_S3_REGION=us-east-1
```

---

## 💾 Database Schema (PostgreSQL)

```sql
-- Users Table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  aws_cognito_id VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  currency VARCHAR(10) DEFAULT 'USD',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Expenses Table
CREATE TABLE expenses (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100),
  merchant VARCHAR(255),
  date DATE,
  description TEXT,
  receipt_url VARCHAR(500),
  ocr_data JSONB,
  tags TEXT[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_date (user_id, date)
);

-- Budgets Table
CREATE TABLE budgets (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category VARCHAR(100),
  limit DECIMAL(10, 2),
  spent DECIMAL(10, 2) DEFAULT 0,
  month VARCHAR(7),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, category, month)
);

-- Chat History (Optional)
CREATE TABLE chat_messages (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(10),
  content TEXT,
  tokens_used INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🤖 Chatbot Quick Setup

1. **Install dependencies:**
   ```bash
   npm install ai @ai-sdk/openai
   ```

2. **Get API key:**
   - Go to https://platform.openai.com/api-keys
   - Create new key
   - Add to `.env.local`: `OPENAI_API_KEY=sk-xxx`

3. **Create API route** (`app/api/chat/expense-assistant.ts`):
   ```typescript
   import { streamText } from 'ai'
   import { openai } from '@ai-sdk/openai'

   const systemPrompt = `You are an AI expense tracking assistant...`

   export async function POST(req: Request) {
     const { messages, userContext } = await req.json()
     
     return streamText({
       model: openai('gpt-4-turbo'),
       system: systemPrompt,
       messages,
     }).toDataStreamResponse()
   }
   ```

4. **Update chatbot component** to call the API instead of using demo responses

5. **Test:** Send a message to the chatbot

---

## 🎯 Key Features by File

| Feature | Primary File | Support Files |
|---------|--------------|---------------|
| **AWS Auth** | `app/login/page.tsx` | `app/layout.tsx`, `middleware.ts` |
| **Database** | `lib/db.ts` | `app/api/expenses/route.ts`, `app/api/budgets/route.ts` |
| **OCR** | `app/dashboard/ocr/page.tsx` | `app/api/ocr/analyze.ts`, `lib/ocr-parser.ts` |
| **Chatbot** | `app/dashboard/chatbot/page.tsx` | `app/api/chat/expense-assistant.ts`, `lib/chatbot-training.ts` |
| **Calendar** | `components/expense-calendar.tsx` | `app/dashboard/page.tsx`, `app/dashboard/add-expense/page.tsx` |
| **Quick Add** | `components/quick-add-expense.tsx` | `lib/expense-extractor.ts` |

---

## 🧪 Testing Checklist

### Authentication
- [ ] Register new account
- [ ] Login with credentials
- [ ] Logout
- [ ] Session persists on refresh
- [ ] Expired session redirects to login

### Expenses
- [ ] Add expense via form
- [ ] Add expense via OCR
- [ ] Add expense via chatbot
- [ ] Edit existing expense
- [ ] Delete expense
- [ ] Filter by date/category
- [ ] View monthly total

### OCR
- [ ] Upload receipt image
- [ ] Extract merchant name
- [ ] Extract amount
- [ ] Extract date
- [ ] Extract line items
- [ ] Edit extracted data
- [ ] Save as expense

### Chatbot
- [ ] Send message
- [ ] Get response
- [ ] Extract expense from message
- [ ] Use user context (show budgets, recent expenses)
- [ ] Clear chat history
- [ ] Monitor token usage

### Calendar
- [ ] Display calendar on dashboard
- [ ] Highlight days with expenses
- [ ] Click date to filter expenses
- [ ] Show daily total on hover

---

## 💰 Cost Estimates (AWS)

| Service | Free Tier | Monthly Cost |
|---------|-----------|--------------|
| Cognito | 50K users | $0-15 |
| RDS | 750 hrs | $10-30 |
| Textract | 100 pages | $1.50 per 100 pages |
| S3 | 5GB | $0.10-0.50 |
| OpenAI | $5-20 credit | $10-50 |
| **Total** | **Free** | **$21-96/month** |

**Optimization:** Use caching, batch requests, and fallback responses to reduce costs by 50-70%.

---

## 🚨 Common Issues & Solutions

### "UnrecognizedClientException"
- **Issue:** Wrong Cognito Client ID
- **Fix:** Check `.env.local` has correct COGNITO_CLIENT_ID

### "ConnectionRefused" (Database)
- **Issue:** RDS not accessible
- **Fix:** Check security group allows inbound on port 5432

### "API Rate Limited"
- **Issue:** Too many OCR/ChatBot requests
- **Fix:** Implement rate limiting and caching

### "Receipts not extracting"
- **Issue:** Image quality or format
- **Fix:** Use clear, straight-on photos of receipts

### "Chatbot responses are slow"
- **Issue:** Using GPT-4 (slower than GPT-3.5)
- **Fix:** Switch to GPT-3.5-turbo for speed, use GPT-4 for complex queries

---

## 📚 Additional Resources

### AWS Documentation
- [Cognito Setup](https://docs.aws.amazon.com/cognito/)
- [RDS Setup](https://docs.aws.amazon.com/rds/)
- [Textract Setup](https://docs.aws.amazon.com/textract/)
- [S3 Setup](https://docs.aws.amazon.com/s3/)

### AI/LLM Documentation
- [Vercel AI SDK](https://sdk.vercel.ai)
- [OpenAI API](https://platform.openai.com/docs)
- [Anthropic Claude](https://docs.anthropic.com)

### Next.js
- [Next.js Docs](https://nextjs.org/docs)
- [API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware)

---

## 🎓 Learning Path

**Beginner (0-2 weeks):**
1. Read AWS_INTEGRATION_GUIDE.md Overview
2. Set up AWS Account
3. Create Cognito User Pool
4. Update login page

**Intermediate (2-4 weeks):**
1. Set up RDS database
2. Create API routes
3. Integrate Textract for OCR
4. Deploy to production

**Advanced (4-6 weeks):**
1. Integrate LLM chatbot
2. Implement fine-tuning
3. Add calendar features
4. Optimize costs

---

## ✅ Success Criteria

Your implementation is complete when:

- [ ] Users can register and login via AWS Cognito
- [ ] Expenses are saved to RDS/DynamoDB database
- [ ] OCR accurately extracts bill/receipt data
- [ ] Chatbot responds to expense-related questions
- [ ] Calendar shows spending by date
- [ ] Expenses can be logged via chatbot
- [ ] All tests pass
- [ ] App deployed to production
- [ ] Costs are under budget

---

## 📞 Support

For issues or questions:

1. Check the relevant guide:
   - AWS_INTEGRATION_GUIDE.md (AWS issues)
   - CHATBOT_TRAINING_GUIDE.txt (LLM issues)
   - FILES_TO_MODIFY.txt (Implementation help)

2. Check AWS/OpenAI documentation

3. Review error logs in CloudWatch

4. Test with sample data

---

## 🎉 Next Steps

1. **Start with authentication:**
   - Read: AWS_INTEGRATION_GUIDE.md → Authentication Setup
   - File: FILES_TO_MODIFY.txt → Section 1

2. **Then database:**
   - Read: AWS_INTEGRATION_GUIDE.md → Database Setup
   - File: FILES_TO_MODIFY.txt → Section 2

3. **Then OCR:**
   - Read: AWS_INTEGRATION_GUIDE.md → OCR Integration
   - File: FILES_TO_MODIFY.txt → Section 3

4. **Then chatbot:**
   - Read: CHATBOT_TRAINING_GUIDE.txt → Full guide
   - File: FILES_TO_MODIFY.txt → Section 4

5. **Finally, calendar & features:**
   - File: FILES_TO_MODIFY.txt → Sections 5-6

---

**Estimated Timeline:** 4-6 weeks at 20 hours/week  
**Total Effort:** 80-120 hours  
**Difficulty:** Intermediate to Advanced

Good luck! 🚀

---

**Last Updated:** May 2026  
**Version:** 1.0
