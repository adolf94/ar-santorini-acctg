# Santorini Accounting - HOA Financial Management Software

This document outlines the architecture and MVP feature set for the Subdivision Homeowners Association (HOA) accounting software.

## MVP Scope & Features

### Core Accounting (Double-Entry)
- **Chart of Accounts**: Standardized accounts for HOA (Assets, Liabilities, Equity, Revenue, Expenses).
- **General Ledger**: Immutable ledger for all financial transactions.
- **Manual Payment Entry**: Ability to manually record cash, check, and bank transfer payments. No 3rd party payment gateways for now.
- **Accounts Receivable (A/R) & Accounts Payable (A/P)**: Tracking pending dues and vendor bills.

### Financial Reporting
- **Income Statement (Profit & Loss)**
- **Balance Sheet**
- **Statement of Cash Flows**

> [!NOTE]
> For MVP 1, we are focusing strictly on core accounting. Automated billing and homeowner portals are deferred to later phases. The system will be used exclusively by an **Admin**.

## Technical Architecture

- **Frontend**: Next.js (React) with Material UI (MUI).
  - *Hosting*: Azure Static Web Apps. Azure Static Web Apps supports Next.js Server-Side Rendering (SSR) through its hybrid Next.js deployment using managed Azure Functions.
  - **UI/UX Design System (Swiss Minimalism):**
    - **Typography**: Lexend for headings (clean, geometric), Source Sans 3 for body (readable, professional).
    - **Color Palette**: Minimalist and fresh.
      - *Primary*: Cyan 600 (`#0891B2`)
      - *Secondary*: Cyan 400 (`#22D3EE`)
      - *CTA*: Green 500 (`#22C55E` for actions like "New Transaction")
      - *Background*: Clean white or Cyan 50 (`#ECFEFF`)
      - *Text*: Deep Cyan (`#164E63`)
    - **Key Effects**: Spacious layout (Minimal Single Column pattern adapted for dashboard), subtle hovers, sharp shadows if any, clear typography hierarchy. Smooth transitions and accessible contrast.
- **Backend API**: .NET built as an **Azure Function App** (Isolated Worker model to support middleware and DI) using C#.
  - *Coding Standards*: Following the ACN AppDev .NET coding skill (`D:\Users\adolf\source\repos\appdev-coding-skill\backend-dotnet\skill`), adapted for Azure Functions. Features include: 
    - Strict `HttpTrigger -> Service -> DbContext` layer pattern (no Repositories folder).
    - `IOptions<T>` for strongly typed configuration.
    - Global exception middleware for RFC 7807 ProblemDetails.
    - DTO boundaries on all HTTP triggers.
- **Database**: Azure Cosmos DB.
  - *Note on cost & accounting*: To ensure accounting integrity (ACID properties for double-entry journal postings) while minimizing cost with CosmosDB, we will use CosmosDB TransactionalBatches. We will use the EF Core Cosmos provider and structure our entities to share the same partition key per transaction batch.
- **Authentication/Authorization**: Custom OAuth2 server ([ar-oauth2](https://github.com/adolf94/ar-oauth2)). The Function App will use internal JWT validation after exchanging the token with the custom OAuth server.
- **Document Storage**: Azure Blob Storage (for uploading and storing receipts, bills, and payment proofs).

---

## Proposed Changes

### Frontend Prototype Extensions

#### [MODIFY] [frontend/src/app/accounts/page.tsx](file:///g:/Users/adolf/source/repos/santorini-acctg/frontend/src/app/accounts/page.tsx)
- Implement an "Add Account" modal dialog allowing users to enter a new account code, name, type (Asset, Liability, Equity, Revenue, Expense), and normal balance.

#### [MODIFY] [frontend/src/app/journals/page.tsx](file:///g:/Users/adolf/source/repos/santorini-acctg/frontend/src/app/journals/page.tsx)
- Implement an "Edit Transaction" dialog leveraging the existing journal entry form layout to edit descriptions, references, and line items.

#### [NEW] [frontend/src/app/reports/page.tsx](file:///g:/Users/adolf/source/repos/santorini-acctg/frontend/src/app/reports/page.tsx)
- Create a Reports dashboard with clean, navigable cards linking to the individual financial reports.

#### [NEW] [frontend/src/app/reports/balance-sheet/page.tsx](file:///g:/Users/adolf/source/repos/santorini-acctg/frontend/src/app/reports/balance-sheet/page.tsx)
- Build a prototype displaying Assets vs Liabilities & Equity, using standard accounting hierarchy layouts formatted with our Swiss Minimalism UI.

#### [NEW] [frontend/src/app/reports/income-statement/page.tsx](file:///g:/Users/adolf/source/repos/santorini-acctg/frontend/src/app/reports/income-statement/page.tsx)
- Build a prototype for the Profit & Loss (P&L) report, calculating and displaying Revenues minus Expenses to show Net Income for a mocked period.

#### [NEW] [frontend/src/app/reports/cash-flow/page.tsx](file:///g:/Users/adolf/source/repos/santorini-acctg/frontend/src/app/reports/cash-flow/page.tsx)
- Build a prototype for the Statement of Cash Flows detailing operating, investing, and financing activities.

#### General UI Updates
- Update all currency formatting to use the Philippine Peso symbol (`₱` or `P`) across the dashboard and all existing/new pages.
