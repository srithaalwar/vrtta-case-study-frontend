---

##  `frontend/README.md`

```markdown
# Frontend – Sustainability Dashboard (React + Vite)

This is the frontend dashboard for the **Vṛtta Case Study**.  
It allows you to:
- Submit products for sustainability scoring
- View overall summary in charts
- Track recent submissions

---

##  Setup & Run Locally

### 1. Install Dependencies
```bash
cd frontend
npm install
2. Start Development Server
bash
Copy code
npm run dev


Components
SubmitForm.jsx

Simple form to submit new product details

Sends data to POST /score

Displays results below the form

Dashboard.jsx

Fetches /score-summary and /history

Displays:

Pie chart (ratings distribution)

Bar chart (scores per product)

Top sustainability issues list

Auto-refreshes every 5 seconds