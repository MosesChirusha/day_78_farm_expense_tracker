# Day 78: AgriLedger (Farm Expense Tracker)

AgriLedger is a financial logging tool specifically designed for small-scale farmers to document their operational costs. This transparency helps build the financial history necessary to secure credit and micro-loans.

## The Problem: Lack of Financial Visibility
Many smallholder farmers are excluded from the formal financial system (banks and micro-lenders) because they lack written records of their expenses and cash flow. Without a "paper trail," lenders view them as high-risk, limiting the farmer's ability to invest in better seeds, equipment, or irrigation.

## The Solution: Digital Expense Logging
This application provides a simple, offline-first interface to:
1.  **Log Daily Costs:** Track inputs like seeds, fertilizers, labor, and transport.
2.  **Categorize Spending:** Automatically group expenses to see where the most capital is being deployed.
3.  **Generate Reports:** Export data as a CSV file that can be printed or emailed to bank officers as proof of operational history.
4.  **Local Persistence:** Uses `localStorage` so data remains on the farmer's device without requiring a constant internet connection or expensive servers.

## Tech Stack
* **HTML5:** Structure for form inputs and data tables.
* **CSS3:** Responsive layout designed for visibility in outdoor/high-glare conditions.
* **Vanilla JS:** Logic for calculating totals and managing data.
* **Web Storage API (localStorage):** Local data persistence.