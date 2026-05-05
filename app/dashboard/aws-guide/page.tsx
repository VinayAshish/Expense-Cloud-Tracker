'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ProtectedRoute } from '@/components/protected-route'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import { ChevronDown } from 'lucide-react'

interface Section {
  id: string
  title: string
  icon: string
  description: string
  setup: string[]
  codeExample: string
  costEstimate: string
  alternatives: string[]
}

const sections: Section[] = [
  {
    id: 'textract',
    title: 'AWS Textract - OCR Service',
    icon: '📄',
    description: 'Advanced OCR service for extracting text, forms, and tables from documents',
    setup: [
      '1. Create AWS account at aws.amazon.com',
      '2. Navigate to Textract console',
      '3. Create IAM user with TextractFullAccess',
      '4. Generate access keys',
      '5. Store in .env.local',
    ],
    codeExample: `// Backend: pages/api/ocr.ts
import { TextractClient, DetectDocumentTextCommand } from "@aws-sdk/client-textract"
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3"

const textractClient = new TextractClient({ region: 'us-east-1' })

export async function POST(req: Request) {
  const { imageUrl } = await req.json()
  
  const command = new DetectDocumentTextCommand({
    Document: { S3Object: { Bucket: 'bucket-name', Name: imageUrl } }
  })
  
  const response = await textractClient.send(command)
  
  // Parse blocks to extract merchant, amount, date
  const extractedData = parseTextractResponse(response)
  
  return Response.json(extractedData)
}`,
    costEstimate: 'Pay per document: $1.50 per page (free tier: 100 pages/month)',
    alternatives: [
      'Google Cloud Vision API - Similar pricing, excellent accuracy',
      'Azure Computer Vision - Enterprise features, higher cost',
      'Tesseract.js (local) - Free, lower accuracy, works offline',
    ],
  },
  {
    id: 's3',
    title: 'AWS S3 - File Storage',
    icon: '🗄️',
    description: 'Scalable cloud storage for receipts and expense documents',
    setup: [
      '1. Create S3 bucket in AWS Console',
      '2. Enable versioning (optional)',
      '3. Set bucket policy for upload access',
      '4. Create CloudFront distribution (optional CDN)',
      '5. Configure CORS for browser uploads',
    ],
    codeExample: `// Backend: pages/api/upload.ts
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3"

const s3 = new S3Client({ region: 'us-east-1' })

export async function POST(req: Request) {
  const { file, fileName } = await req.json()
  
  const command = new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET,
    Key: \`receipts/\${Date.now()}_\${fileName}\`,
    Body: Buffer.from(file, 'base64'),
    ContentType: 'image/jpeg',
  })
  
  await s3.send(command)
  
  return Response.json({ 
    success: true, 
    url: \`s3://\${bucket}/receipts/...\` 
  })
}`,
    costEstimate: 'Storage: $0.023/GB/month, Requests: $0.0004 per PUT',
    alternatives: [
      'Google Cloud Storage - Similar pricing',
      'Vercel Blob - Optimized for Next.js apps',
      'Azure Blob Storage - Enterprise option',
    ],
  },
  {
    id: 'lambda',
    title: 'AWS Lambda - Serverless Processing',
    icon: '⚙️',
    description: 'Process expenses and send notifications without managing servers',
    setup: [
      '1. Create Lambda function in AWS Console',
      '2. Use Node.js 18+ runtime',
      '3. Set up S3 trigger on upload',
      '4. Grant Textract permissions',
      '5. Configure timeout (default 3 sec → increase to 60)',
    ],
    codeExample: `// Lambda function: processReceipt.js
import { TextractClient, DetectDocumentTextCommand } from "@aws-sdk/client-textract"

const textract = new TextractClient({ region: 'us-east-1' })

export const handler = async (event) => {
  const bucket = event.Records[0].s3.bucket.name
  const key = event.Records[0].s3.object.key
  
  const command = new DetectDocumentTextCommand({
    Document: { S3Object: { Bucket: bucket, Name: key } }
  })
  
  const response = await textract.send(command)
  
  // Extract and process data
  const expense = parseExpense(response)
  
  // Store in database
  await saveExpense(expense)
  
  return { statusCode: 200, body: 'Processed' }
}`,
    costEstimate: 'Free tier: 1M requests/month, then $0.20 per 1M requests',
    alternatives: [
      'Google Cloud Functions - 2M free calls/month',
      'Azure Functions - 1M executions free',
      'Vercel Functions - Easier Next.js integration',
    ],
  },
  {
    id: 'cognito',
    title: 'AWS Cognito - Authentication',
    icon: '🔐',
    description: 'Managed user authentication with social login and MFA',
    setup: [
      '1. Create User Pool in Cognito console',
      '2. Configure password policy',
      '3. Add social providers (Google, Facebook)',
      '4. Create App client',
      '5. Set up Cognito domain',
    ],
    codeExample: `// Frontend: lib/auth.ts
import { CognitoIdentityProviderClient, InitiateAuthCommand } from "@aws-sdk/client-cognito-identity-provider"

const cognito = new CognitoIdentityProviderClient({ region: 'us-east-1' })

export async function signIn(email: string, password: string) {
  const command = new InitiateAuthCommand({
    ClientId: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID,
    AuthFlow: 'USER_PASSWORD_AUTH',
    AuthParameters: {
      USERNAME: email,
      PASSWORD: password,
    }
  })
  
  const response = await cognito.send(command)
  
  // Store tokens
  localStorage.setItem('accessToken', response.AuthenticationResult.AccessToken)
  localStorage.setItem('refreshToken', response.AuthenticationResult.RefreshToken)
  
  return response
}`,
    costEstimate: 'Free tier: 50K monthly active users, then $0.00575 per user',
    alternatives: [
      'Auth.js (NextAuth.js) - Open source, works with any DB',
      'Clerk - Better UX, easier setup',
      'Firebase Auth - Google ecosystem',
    ],
  },
  {
    id: 'dynamodb',
    title: 'AWS DynamoDB - NoSQL Database',
    icon: '📊',
    description: 'Fully managed NoSQL database for expense and budget data',
    setup: [
      '1. Create DynamoDB table',
      '2. Set primary key: userId (partition) + timestamp (sort)',
      '3. Enable point-in-time recovery',
      '4. Set up GSI for category queries',
      '5. Enable auto-scaling',
    ],
    codeExample: `// Backend: lib/db.ts
import { DynamoDBClient } from "@aws-sdk/client-dynamodb"
import { DynamoDBDocumentClient, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb"

const client = new DynamoDBClient({ region: 'us-east-1' })
const docClient = DynamoDBDocumentClient.from(client)

export async function saveExpense(userId: string, expense: any) {
  const command = new PutCommand({
    TableName: 'Expenses',
    Item: {
      userId,
      timestamp: Date.now(),
      merchant: expense.merchant,
      amount: expense.amount,
      category: expense.category,
      ...expense
    }
  })
  
  return docClient.send(command)
}

export async function getExpensesByMonth(userId: string, month: string) {
  const command = new QueryCommand({
    TableName: 'Expenses',
    KeyConditionExpression: 'userId = :userId AND #ts BETWEEN :start AND :end',
    ExpressionAttributeNames: { '#ts': 'timestamp' },
    ExpressionAttributeValues: {
      ':userId': userId,
      ':start': new Date(\`\${month}-01\`).getTime(),
      ':end': new Date(\`\${month}-32\`).getTime()
    }
  })
  
  return docClient.send(command)
}`,
    costEstimate: 'On-demand: $1.25 per million reads, $6.25 per million writes',
    alternatives: [
      'RDS PostgreSQL - Better for relational data',
      'MongoDB Atlas - More flexible schema',
      'Supabase - PostgreSQL with Realtime',
    ],
  },
  {
    id: 'rds',
    title: 'AWS RDS - Relational Database',
    icon: '🗂️',
    description: 'Managed PostgreSQL/MySQL database with automatic backups',
    setup: [
      '1. Create RDS instance (PostgreSQL recommended)',
      '2. Set instance size and storage',
      '3. Enable automated backups (default: 7 days)',
      '4. Configure security group',
      '5. Create database and initial schema',
    ],
    codeExample: `// Backend: lib/database.ts
import { Pool } from 'pg'

const pool = new Pool({
  host: process.env.RDS_HOSTNAME,
  user: process.env.RDS_USER,
  password: process.env.RDS_PASSWORD,
  database: process.env.RDS_DATABASE,
  port: 5432,
})

export async function saveExpense(expense: any) {
  const query = \`
    INSERT INTO expenses (user_id, merchant, amount, category, date, description)
    VALUES (\$1, \$2, \$3, \$4, \$5, \$6)
    RETURNING *
  \`
  
  const result = await pool.query(query, [
    expense.userId,
    expense.merchant,
    expense.amount,
    expense.category,
    expense.date,
    expense.description
  ])
  
  return result.rows[0]
}

export async function getExpensesByCategory(userId: string, month: string) {
  const query = \`
    SELECT category, SUM(amount) as total
    FROM expenses
    WHERE user_id = \$1 AND DATE_TRUNC('month', date) = \$2
    GROUP BY category
  \`
  
  const result = await pool.query(query, [userId, month])
  return result.rows
}`,
    costEstimate: 'db.t3.micro: $10/month, includes 20GB storage + backups',
    alternatives: [
      'Aurora PostgreSQL - Better scaling, auto-scaling',
      'Neon - Serverless PostgreSQL',
      'Supabase - PostgreSQL + Auth + Realtime',
    ],
  },
  {
    id: 'architecture',
    title: 'Complete Architecture Overview',
    icon: '🏗️',
    description: 'How all AWS services work together',
    setup: [
      'Frontend (Next.js) → Cognito (Auth)',
      'Frontend → API Gateway → Lambda (Process)',
      'Lambda → Textract (OCR)',
      'Lambda → S3 (Store receipts)',
      'Lambda → RDS (Save expense data)',
      'Frontend → RDS (Query analytics)',
      'CloudWatch (Monitoring)',
      'CloudFront (CDN for media)',
    ],
    codeExample: `// Complete flow example:
// 1. User uploads receipt
const uploadReceipt = async (file: File) => {
  // Upload to S3
  await fetch('/api/upload', { body: file })
  // S3 triggers Lambda
}

// 2. Lambda processes (triggered by S3)
// Lambda calls Textract → parses → saves to RDS

// 3. Frontend queries data
const getAnalytics = async () => {
  const response = await fetch('/api/analytics')
  return response.json()
}

// 4. API queries RDS and returns to frontend
// Real-time updates via WebSocket or polling`,
    costEstimate: 'Typical app: $20-50/month depending on usage',
    alternatives: [
      'Google Cloud Platform - Similar architecture',
      'Azure - Enterprise features',
      'Vercel + Supabase - Simpler, less managed',
    ],
  },
]

export default function AWSGuidePage() {
  const [expandedId, setExpandedId] = useState<string>('textract')

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <DashboardNav />

        <main className="ml-72 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold mb-2">AWS Implementation Guide</h1>
            <p className="text-muted-foreground mb-8">
              Learn how to scale this app to production using AWS services
            </p>

            {/* Important Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <Card className="p-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 border-orange-500/20">
                <p className="font-semibold mb-2">Important Note</p>
                <p className="text-muted-foreground">
                  This application does NOT use any AWS services. This guide is provided for educational purposes only, 
                  showing you how to implement AWS services if you wanted to scale this application to production.
                </p>
              </Card>
            </motion.div>

            {/* Services Grid */}
            <div className="space-y-4">
              {sections.map((section, index) => (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <Card
                    className="backdrop-blur-sm cursor-pointer overflow-hidden"
                    onClick={() => setExpandedId(expandedId === section.id ? '' : section.id)}
                  >
                    {/* Header */}
                    <div className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 border-b border-border hover:from-primary/10 hover:to-accent/10 transition-colors flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{section.icon}</span>
                        <div>
                          <h2 className="text-xl font-bold">{section.title}</h2>
                          <p className="text-sm text-muted-foreground">{section.description}</p>
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedId === section.id ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: expandedId === section.id ? 'auto' : 0,
                        opacity: expandedId === section.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 space-y-6">
                        {/* Setup Steps */}
                        <div>
                          <h3 className="font-semibold mb-3">Setup Steps</h3>
                          <ol className="space-y-2">
                            {section.setup.map((step, i) => (
                              <li key={i} className="text-sm text-muted-foreground">
                                {step}
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Code Example */}
                        <div>
                          <h3 className="font-semibold mb-3">Code Example</h3>
                          <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                            <pre className="font-mono text-xs text-muted-foreground whitespace-pre-wrap break-words">
                              {section.codeExample}
                            </pre>
                          </div>
                        </div>

                        {/* Cost */}
                        <div>
                          <h3 className="font-semibold mb-2">Pricing</h3>
                          <p className="text-sm text-muted-foreground">{section.costEstimate}</p>
                        </div>

                        {/* Alternatives */}
                        <div>
                          <h3 className="font-semibold mb-2">Alternatives</h3>
                          <ul className="space-y-1">
                            {section.alternatives.map((alt, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                                <span className="text-primary">→</span> {alt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Best Practices */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <Card className="p-8 backdrop-blur-sm bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-500/20">
                <h2 className="text-2xl font-bold mb-4">Production Best Practices</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Security</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>✓ Use IAM roles for service permissions</li>
                      <li>✓ Enable VPC for database</li>
                      <li>✓ Use AWS Secrets Manager for keys</li>
                      <li>✓ Enable CloudTrail for auditing</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Performance</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>✓ Use CloudFront CDN</li>
                      <li>✓ Enable RDS auto-scaling</li>
                      <li>✓ Cache responses (Redis/ElastiCache)</li>
                      <li>✓ Monitor with CloudWatch</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Reliability</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>✓ Multi-AZ deployment for RDS</li>
                      <li>✓ Auto-scaling for Lambda</li>
                      <li>✓ Backups every 7 days</li>
                      <li>✓ Disaster recovery plan</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Monitoring</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>✓ CloudWatch dashboards</li>
                      <li>✓ SNS alerts for errors</li>
                      <li>✓ X-Ray for tracing</li>
                      <li>✓ Budget alerts</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Next Steps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-8"
            >
              <Card className="p-8 backdrop-blur-sm">
                <h2 className="text-2xl font-bold mb-4">Next Steps</h2>
                <ol className="space-y-3">
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">1</span>
                    <span>Create AWS account and set up billing alerts</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">2</span>
                    <span>Start with RDS or DynamoDB for data persistence</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">3</span>
                    <span>Move authentication to Cognito</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">4</span>
                    <span>Integrate S3 for receipt storage</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">5</span>
                    <span>Add Textract for production-grade OCR</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">6</span>
                    <span>Implement Lambda for background processing</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">7</span>
                    <span>Set up monitoring and alerts</span>
                  </li>
                </ol>
              </Card>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
