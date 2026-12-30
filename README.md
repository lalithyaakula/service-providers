        Service Providers
        This is a small project that shows service providers as cards. You can search by   name,city or category, and filter by category. All the data is sample data.

        I used Next.js for the page and Node.js with Express for the API.

        Project folders

        backend has the API and the 10 sample providers.

        frontend has the page, the components and the styles.

        sql has the query that counts providers in each city.

        screenshots has the Postman, SQL and bug screenshots.

        TESTING.md has the test cases and the bug report.

        How to run

        You need Node.js 20.9 or newer. Open two terminals.


        PROJECT STRUCTURE

            service-providers
            │
            ├── backend
            │   ├── data
            │   │   └── providers.js          → 10 sample providers
            │   ├── server.js                 → API code
            │   └── package.json
            │
            ├── frontend
            │   ├── app
            │   │   ├── page.js               → main page
            │   │   ├── layout.js             → page layout
            │   │   └── globals.css           → page styles
            │   ├── components
            │   │   ├── Filters.js            → search and category filter
            │   │   └── ProviderCard.js       → one provider card
            │   └── package.json
            │
            ├── sql
            │   └── providers_by_city.sql     → providers in each city
            │
            ├── screenshots                   → Postman, SQL and bug images
            ├── README.md                     → project details
            └── TESTING.md                    → test cases and bug report

        In the first terminal:

            cd backend
            npm install
            npm start

        In the second terminal:

            cd frontend
            npm install
            npm run dev

        Then open http://localhost:3000 in the browser.

        API addresses (the API runs on http://localhost:4000)

        /api/providers shows all 10 providers.

        /api/providers?q=pune searches by name, city or category.

        /api/providers?category=Plumbing filters by category.

        /api/categories shows the list of categories.


        HOW IT WORKS
            User → Next.js page → Node.js API → sample data
            User ← provider cards ← JSON response

        Where I used AI  - I used Claude to generate the code and for writing the test cases,i wrote the SQL Query and checked the Query.  I have tested the test cases. I ran the project, tested it and took the screenshots myself .

        What I would improve
        Search with more than one word, a real database, pagination and automated tests.