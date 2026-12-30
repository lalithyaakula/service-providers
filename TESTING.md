# Manual testing
Environment: Windows 11, Chrome
# Test cases
| ID | Steps | Expected result | Actual result | Pass/Fail |

| TestCase01 | Open the page | 10 provider cards appear |10 cards appeared |Pass|
| TestCase02 | Search 'spark' | Only SparkClean Home Services appears | Only SparkClean Home Services appeared | Pass |
| TestCase03 | Select category Plumbing | Ravi Plumbing Works and QuickFix Plumbers appear | Both providers appeared|Pass |
| TestCase04 | Select Electrical, then search 'pune'   | Only BrightWire Electric appears | Only BrightWire Electric appeared | Pass |
| TestCase05 | Search 'xyz' | "No providers found." appears | "No providers found." appeared | Pass |

# Bug report: BUG-01
Title: Search returns nothing when name and city are typed together
Severity / Priority: Medium / Medium
Steps to reproduce
1. Start the API and the page.
2. Open http://localhost:3000.
3. Type 'ravi pune'  in the search box.

Expected: Ravi Plumbing Works (Pune) appears.
Actual: "No providers found"
Cause: the full search text is checked against the name, city and category one at a time. No single field contains "ravi pune", so nothing matches.
Suggested fix:split the text into words and require each word to match the name ,city or category.
Status: Open
Evidence: screenshots/bug-01
