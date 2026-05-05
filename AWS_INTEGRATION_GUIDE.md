# AWS Integration Guide for Expense Tracker

This guide explains how to integrate AWS services into your React-based expense tracking application. The application is currently built with client-side storage but can be made AWS-compatible with the modifications outlined below.

## Table of Contents
1. [Authentication Setup](#authentication-setup)
2. [Database Setup](#database-setup)
3. [OCR Integration](#ocr-integration)
4. [File Storage](#file-storage)
5. [Implementation Steps](#implementation-steps)

---

## Authentication Setup

### AWS Cognito Integration

AWS Cognito is the recommended service for user authentication and management.

**File Location:** `app/login/page.tsx` and `app/register/page.tsx`

**Required AWS Services:**
- AWS Cognito User Pool
- AWS Cognito Identity Pool (for temporary credentials)

**Setup Steps:**

1. **Create AWS Cognito User Pool:**
   - Navigate to AWS Console > Amazon Cognito
   - Create a new User Pool
   - Configure password policies
   - Set up email verification (optional)
   - Note down: `User Pool ID` and `Client ID`

2. **Environment Variables to Add:**
   ```
   NEXT_PUBLIC_AWS_REGION=us-east-1
   NEXT_PUBLIC_COGNITO_USER_POOL_ID=your-user-pool-id
   NEXT_PUBLIC_COGNITO_CLIENT_ID=your-client-id
   NEXT_PUBLIC_COGNITO_IDENTITY_POOL_ID=your-identity-pool-id
   AWS_SECRET_ACCESS_KEY=your-secret-key
   AWS_ACCESS_KEY_ID=your-access-key
   ```

3. **Code Changes Required:**
   - Replace Zustand auth logic with Cognito SDK
   - Import: `import { Amplify, Auth } from 'aws-amplify'`
   - Update `handleSubmit()` in login page to use `Auth.signIn()`
   - Update registration to use `Auth.signUp()`

**Modified Code Example:**
```typescript
// In app/login/page.tsx
import { Auth } from 'aws-amplify'

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  try {
    const user = await Auth.signIn(email, password)
    // Redirect to dashboard
  } catch (error) {
    setError(error.message)
  }
}
```

---

## Database Setup

### AWS RDS (PostgreSQL) or DynamoDB

**File Locations:**
- `lib/store.ts` - State management
- `app/api/expenses/route.ts` (NEW - to be created)
- `app/api/budgets/route.ts` (NEW - to be created)

### Option A: RDS PostgreSQL (Recommended for SQL)

1. **Create RDS Instance:**
   - AWS Console > RDS > Create Database
   - Engine: PostgreSQL
   - DB Instance Class: db.t3.micro (free tier eligible)
   - Storage: 20 GB
   - Multi-AZ: Disabled (for development)

2. **Create Database Tables:**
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
     user_id INTEGER NOT NULL REFERENCES users(id),
     amount DECIMAL(10, 2),
     category VARCHAR(100),
     merchant VARCHAR(255),
     date DATE,
     description TEXT,
     receipt_url VARCHAR(500),
     ocr_data JSONB,
     tags TEXT[],
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   -- Budgets Table
   CREATE TABLE budgets (
     id SERIAL PRIMARY KEY,
     user_id INTEGER NOT NULL REFERENCES users(id),
     category VARCHAR(100),
     limit DECIMAL(10, 2),
     spent DECIMAL(10, 2) DEFAULT 0,
     month VARCHAR(7),
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

3. **Environment Variables:**
   ```
   DATABASE_URL=postgresql://user:password@your-rds-endpoint:5432/expense_tracker
   ```

4. **Code Changes:**
   - Create API routes in `app/api/` folder
   - Replace Zustand store calls with fetch() to API routes
   - Use `pg` or `prisma` library for database queries

### Option B: AWS DynamoDB (Recommended for NoSQL)

1. **Create DynamoDB Tables:**
   - AWS Console > DynamoDB > Create Table
   - Table 1: `Users` (Partition Key: `userId`)
   - Table 2: `Expenses` (Partition Key: `userId`, Sort Key: `expenseId`)
   - Table 3: `Budgets` (Partition Key: `userId`, Sort Key: `month`)

2. **Environment Variables:**
   ```
   AWS_DYNAMODB_TABLE_USERS=Users
   AWS_DYNAMODB_TABLE_EXPENSES=Expenses
   AWS_DYNAMODB_TABLE_BUDGETS=Budgets
   ```

3. **Code Changes:**
   - Install: `npm install @aws-sdk/client-dynamodb`
   - Create API routes using DynamoDB SDK
   - Example usage in `app/api/expenses/route.ts`

---

## OCR Integration

### AWS Textract (Recommended for Better Accuracy)

Replaces the current Tesseract.js implementation with AWS Textract for superior bill/receipt analysis.

**File Location:** `app/dashboard/ocr/page.tsx`

**Current Implementation:**
- Uses Tesseract.js (client-side)
- Works but has lower accuracy (75-85%)

**AWS Textract Benefits:**
- 95%+ accuracy
- Handles multiple items in bills
- Extracts line items, taxes, totals
- Better for handwritten content

**Setup Steps:**

1. **Create IAM Role for Textract:**
   - AWS Console > IAM > Create Role
   - Service: Textract
   - Permissions: `AmazonTextractFullAccess`
   - Attach role to your EC2/Lambda or use Access Keys

2. **Environment Variables:**
   ```
   AWS_REGION=us-east-1
   AWS_ACCESS_KEY_ID=your-key-id
   AWS_SECRET_ACCESS_KEY=your-secret-key
   ```

3. **Create API Route for OCR:**
   **File:** `app/api/ocr/analyze.ts` (NEW)
   ```typescript
   import { TextractClient, AnalyzeDocumentCommand } from '@aws-sdk/client-textract'

   export async function POST(req: Request) {
     const { imageData } = await req.json()
     
     const client = new TextractClient({ region: process.env.AWS_REGION })
     const command = new AnalyzeDocumentCommand({
       Document: { Bytes: Buffer.from(imageData, 'base64') },
       FeatureTypes: ['TABLES', 'FORMS']
     })
     
     const response = await client.send(command)
     
     // Parse response and extract line items
     const lineItems = parseLineItems(response)
     
     return Response.json({
       merchant: extractMerchant(response),
       amount: extractTotal(response),
       date: extractDate(response),
       lineItems: lineItems,
       confidence: calculateConfidence(response)
     })
   }
   ```

4. **Update OCR Page:**
   - Replace Tesseract processing with API call to `/api/ocr/analyze`
   - Display line items array
   - Show confidence scores per item
   - Allow editing of individual line items

---

## File Storage

### AWS S3 (Simple Storage Service)

Stores receipt images and exported reports.

**File Location:** `app/dashboard/ocr/page.tsx` - receipt image storage

**Setup Steps:**

1. **Create S3 Bucket:**
   - AWS Console > S3 > Create Bucket
   - Name: `expense-tracker-receipts-{user-id}`
   - Block all public access: Yes
   - Versioning: Enabled

2. **Configure CORS:**
   ```json
   [
     {
       "AllowedHeaders": ["*"],
       "AllowedMethods": ["GET", "PUT", "POST"],
       "AllowedOrigins": ["https://yourdomain.com"],
       "ExposeHeaders": ["ETag"]
     }
   ]
   ```

3. **Environment Variables:**
   ```
   NEXT_PUBLIC_S3_BUCKET_NAME=expense-tracker-receipts
   NEXT_PUBLIC_S3_REGION=us-east-1
   ```

4. **Create API Route for Upload:**
   **File:** `app/api/upload/receipt.ts` (NEW)
   ```typescript
   import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
   
   export async function POST(req: Request) {
     const { file, userId } = await req.json()
     
     const client = new S3Client({ region: process.env.AWS_REGION })
     const key = `receipts/${userId}/${Date.now()}.jpg`
     
     const command = new PutObjectCommand({
       Bucket: process.env.NEXT_PUBLIC_S3_BUCKET_NAME,
       Key: key,
       Body: Buffer.from(file, 'base64'),
       ContentType: 'image/jpeg'
     })
     
     await client.send(command)
     
     return Response.json({ 
       url: `https://${process.env.NEXT_PUBLIC_S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`
     })
   }
   ```

---

## Implementation Steps

### Phase 1: Core Setup (Week 1-2)
1. Create AWS Account and configure IAM users
2. Set up Cognito User Pool and Identity Pool
3. Create RDS PostgreSQL database and tables
4. Add AWS SDK dependencies: `npm install aws-amplify aws-sdk`

### Phase 2: Authentication (Week 2-3)
1. Update `app/login/page.tsx` to use Cognito
2. Update `app/register/page.tsx` to use Cognito
3. Create middleware for protected routes
4. Test login/registration flow

### Phase 3: Database Migration (Week 3-4)
1. Create API routes in `app/api/`
2. Migrate Zustand store logic to API calls
3. Update components to fetch from API
4. Test CRUD operations

### Phase 4: Advanced Features (Week 4-5)
1. Integrate AWS Textract for OCR
2. Set up S3 for receipt storage
3. Configure CloudWatch for logging
4. Add SNS for email notifications (optional)

### Phase 5: Production (Week 5-6)
1. Set up CloudFront CDN
2. Configure WAF for security
3. Enable encryption at rest and in transit
4. Set up backup strategy

---

## File-by-File Changes Summary

| File | Change Type | Priority |
|------|------------|----------|
| `app/login/page.tsx` | Auth Logic Replacement | High |
| `app/register/page.tsx` | Auth Logic Replacement | High |
| `lib/store.ts` | API Integration | High |
| `app/dashboard/ocr/page.tsx` | OCR Service Switch | Medium |
| `components/protected-route.tsx` | Auth Check Update | High |
| `app/api/*` | New Files (10+ routes) | High |

---

## Cost Estimation (AWS Free Tier)

| Service | Free Tier | Cost After |
|---------|-----------|-----------|
| Cognito | 50K MAU | $0.015 per MAU after |
| RDS | 750 hours/month | $0.10/hour after |
| DynamoDB | 25GB storage | $0.25/GB after |
| Textract | 100 pages/month | $1.50/100 pages after |
| S3 | 5GB storage | $0.023/GB after |
| Data Transfer | 1GB/month outbound | $0.12/GB after |

---

## Security Best Practices

1. **Never commit credentials** - Use environment variables only
2. **Enable MFA** on AWS Console and Cognito
3. **Use IAM roles** instead of access keys when possible
4. **Enable encryption** on S3, RDS, and DynamoDB
5. **Set up VPC** for RDS (private subnet)
6. **Monitor with CloudWatch** for suspicious activity
7. **Regular backups** for database and S3

---

## Troubleshooting

### Common Issues:

**Issue:** "UnrecognizedClientException" in Cognito
- **Solution:** Check `NEXT_PUBLIC_COGNITO_CLIENT_ID` is correct

**Issue:** "AccessDenied" on S3 upload
- **Solution:** Verify IAM role has S3:PutObject permission

**Issue:** RDS connection timeout
- **Solution:** Check security group allows inbound traffic on port 5432

**Issue:** Textract returns "InvalidParameterException"
- **Solution:** Ensure image is base64 encoded and valid

---

## Support & Resources

- AWS Documentation: https://docs.aws.amazon.com
- AWS SDK for JavaScript: https://docs.aws.amazon.com/sdk-for-javascript/
- Cognito Setup: https://docs.aws.amazon.com/cognito/
- RDS Setup: https://docs.aws.amazon.com/rds/
- Textract Setup: https://docs.aws.amazon.com/textract/

---

## Next Steps

1. Choose your AWS services based on requirements
2. Create an AWS Account (if not already done)
3. Follow the implementation steps in order
4. Test each component before moving to the next phase
5. Deploy to production using AWS Amplify or Vercel

---

**Last Updated:** May 2026
**Version:** 1.0
