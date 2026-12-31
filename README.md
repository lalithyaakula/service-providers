# 🛠️ Service Providers
### Local Service Directory with Search and Category Filter

A small full-stack project that helps people find local help such as plumbers, electricians and cleaners. A Next.js page shows providers as cards, and a Node.js API handles search and filtering. All data is sample data.

## 📸 Screenshots

**Home page**

![Home page](screenshots/page.png)

**API: all providers**

![All providers](screenshots/1-all.png)

**API: filter by category**

![Category filter](screenshots/2-category_search.png)

**API: search**

![Search](screenshots/3-search.png)

**API: no match**

![No match](screenshots/4-no-match.png)

**API: categories**

![Categories](screenshots/5-categories.png)

**SQL result**

![SQL result](screenshots/SQL-result.png)

**Bug found in testing**

![Bug](screenshots/BUG-01.png)

## 🧰 Tech Stack
- **Page:** Next.js, React and CSS
- **API:** Node.js, Express and CORS
- **Query:** SQL (SQLite)
- **Testing:** Postman and manual testing

## 🧠 Architecture
- The page runs on port 3000 and shows the cards.
- The API runs on port 4000, filters 10 sample providers and returns JSON.
- There is no database behind the API.

## 🔄 Process Flow
1. The user types a search or picks a category.
2. The page sends it to the API.
3. The API keeps only the matching providers.
4. The page shows the cards, or "No providers found."

## 📂 Project Structure
```text
service-providers
│
├── backend
│   ├── data/providers.js         10 sample providers
│   └── server.js                 API routes
├── frontend
│   ├── app                       page, layout and styles
│   └── components                Filters and ProviderCard
├── sql/providers_by_city.sql     providers in each city
├── screenshots                   project images
├── TESTING.md                    test cases and bug report
└── README.md                     project details
```

## 🚀 Setup Instructions
You need Node.js 20.9 or newer. Open two terminals.

**Terminal 1**
```text
cd backend
npm install
npm start
```

**Terminal 2**
```text
cd frontend
npm install
npm run dev
```

Then open http://localhost:3000

## 🔌 API Endpoints

| Endpoint | Description |
|---|---|
| `/api/providers` | All 10 providers |
| `/api/providers?q=pune` | Search by name, city or category |
| `/api/providers?category=Plumbing` | Filter by category |
| `/api/categories` | List of categories |

## 🌱 Future Improvements
- Search with more than one word
- A real database
- Pagination
- Automated tests
