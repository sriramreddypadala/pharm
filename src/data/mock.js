export const pharmacies = [
  { id: 1, name: "CityCare Pharmacy", location: "Hyderabad", owner: "Ravi Kumar", status: "Approved" },
  { id: 2, name: "MediPlus Store", location: "Vijayawada", owner: "Sita Devi", status: "Pending" },
  { id: 3, name: "HealthHub Pharmacy", location: "Vizag", owner: "Arjun Reddy", status: "Approved" }
];

export const medicines = [
  { id: 1, name: "Paracetamol 500mg", batch: "B123", expiry: "2025-09", stock: 120, price: 50, category: "OTC" },
  { id: 2, name: "Amoxicillin 250mg", batch: "B456", expiry: "2026-02", stock: 60, price: 120, category: "Prescription" },
  { id: 3, name: "Cough Syrup 100ml", batch: "B789", expiry: "2025-12", stock: 40, price: 80, category: "OTC" },
  { id: 4, name: "Metformin 500mg", batch: "B321", expiry: "2026-05", stock: 75, price: 150, category: "Prescription" }
];

export const prescriptions = [
  { id: 1, patient: "John Doe", doctor: "Dr. Smith", medicines: ["Paracetamol 500mg"], status: "Pending" },
  { id: 2, patient: "Anita Sharma", doctor: "Dr. Mehta", medicines: ["Amoxicillin 250mg", "Cough Syrup 100ml"], status: "Approved" }
];

export const orders = [
  { id: 1, patient: "John Doe", items: ["Paracetamol 500mg"], total: 100, status: "Delivered" },
  { id: 2, patient: "Anita Sharma", items: ["Amoxicillin 250mg"], total: 240, status: "Processing" }
];
