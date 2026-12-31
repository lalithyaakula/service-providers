🛠️ SERVICE PROVIDERS
Local Service Directory with Search and Category Filter

A small full-stack project that helps people find local help such as plumbers, electricians and cleaners. A Next.js page shows providers as cards, and a Node.js API handles search and filtering. All data is sample data.


📸 SCREENSHOTS
![Home page](screenshots/page.png)

![All providers](screenshots/1-all.png)

![Category filter](screenshots/2-category_search.png)

![Search](screenshots/3-search.png)

![No match](screenshots/4-no-match.png)

![Categories](screenshots/5-categories.png)

![SQL result](screenshots/sql-result.png)

![Bug](screenshots/bug-01.png)



🧰 TECH STACK
Page: Next.js, React and CSS
API: Node.js, Express and CORS
Query: SQL (SQLite)
Testing: Postman and manual testing


🧠 ARCHITECTURE
The page runs on port 3000 and shows the cards.
The API runs on port 4000, filters 10 sample providers and returns JSON.
There is no database behind the API.


🔄 PROCESS FLOW
1. The user types a search or picks a category.
2. The page sends it to the API.
3. The API keeps only the matching providers.
4. The page shows the cards, or "No providers found."


📂 PROJECT STRUCTURE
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
└── README.txt                    project details


🚀 SETUP INSTRUCTIONS
You need Node.js 20.9 or newer. Open two terminals.
Terminal 1
    cd backend
    npm install
    npm start
Terminal 2
    cd frontend
    npm install
    npm run dev
Then open http://localhost:3000

🔌 API ENDPOINTS
/api/providers                      all 10 providers
/api/providers?q=pune               search by name, city or category
/api/providers?category=Plumbing    filter by category
/api/categories                     list of categories


🌱 FUTURE IMPROVEMENTS

Search with more than one word, a real database, pagination and automated tests.
