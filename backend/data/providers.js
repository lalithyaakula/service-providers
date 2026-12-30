// Sample data only.
export const providers = [
  { id: 1, name: "Ravi Plumbing Works", category: "Plumbing", city: "Pune", rating: 4.6 },
  { id: 2, name: "Sharma Electricals", category: "Electrical", city: "Hyderabad", rating: 4.4 },
  { id: 3, name: "SparkClean Home Services", category: "Cleaning", city: "Bengaluru", rating: 4.7 },
  { id: 4, name: "CoolAir AC Care", category: "AC Repair", city: "Chennai", rating: 4.2 },
  { id: 5, name: "Lakshmi Carpentry", category: "Carpentry", city: "Hyderabad", rating: 4.5 },
  { id: 6, name: "QuickFix Plumbers", category: "Plumbing", city: "Bengaluru", rating: 4.1 },
  { id: 7, name: "BrightWire Electric", category: "Electrical", city: "Pune", rating: 4.3 },
  { id: 8, name: "GreenNest Cleaners", category: "Cleaning", city: "Hyderabad", rating: 4.8 },
  { id: 9, name: "FrostLine AC Services", category: "AC Repair", city: "Bengaluru", rating: 4.0 },
  { id: 10, name: "WoodCraft Studio", category: "Carpentry", city: "Chennai", rating: 4.6 },
];

export const categories = [...new Set(providers.map((p) => p.category))];
