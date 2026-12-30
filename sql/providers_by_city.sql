-- Sample data (same as the API)
DROP TABLE IF EXISTS providers;
CREATE TABLE providers (
  id       INTEGER PRIMARY KEY,
  name     TEXT NOT NULL,
  category TEXT NOT NULL,
  city     TEXT NOT NULL,
  rating   REAL
);

INSERT INTO providers (id, name, category, city, rating) VALUES
  (1, 'Ravi Plumbing Works', 'Plumbing', 'Pune', 4.6),
  (2, 'Sharma Electricals', 'Electrical', 'Hyderabad', 4.4),
  (3, 'SparkClean Home Services', 'Cleaning', 'Bengaluru', 4.7),
  (4, 'CoolAir AC Care', 'AC Repair', 'Chennai', 4.2),
  (5, 'Lakshmi Carpentry', 'Carpentry', 'Hyderabad', 4.5),
  (6, 'QuickFix Plumbers', 'Plumbing', 'Bengaluru', 4.1),
  (7, 'BrightWire Electric', 'Electrical', 'Pune', 4.3),
  (8, 'GreenNest Cleaners', 'Cleaning', 'Hyderabad', 4.8),
  (9, 'FrostLine AC Services', 'AC Repair', 'Bengaluru', 4.0),
  (10, 'WoodCraft Studio', 'Carpentry', 'Chennai', 4.6);

-- Count the providers in each city
SELECT city, COUNT(*) AS provider_count
FROM providers
GROUP BY city
ORDER BY provider_count DESC, city;
