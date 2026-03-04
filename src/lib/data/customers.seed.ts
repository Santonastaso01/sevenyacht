import type { Customer } from "@/lib/types";

export const seedCustomers: Customer[] = [
  { id: "c-001", first_name: "Marco", last_name: "Ferretti", email: "marco.ferretti@email.com", phone: "+39 335 123 4567", preferred_language: "it", created_at: "2025-03-10T09:00:00Z" },
  { id: "c-002", first_name: "Sophie", last_name: "Laurent", email: "sophie.laurent@email.fr", phone: "+33 6 12 34 56 78", preferred_language: "en", created_at: "2025-04-05T14:30:00Z" },
  { id: "c-003", first_name: "James", last_name: "Whitmore", email: "j.whitmore@domain.co.uk", phone: "+44 7700 900123", preferred_language: "en", created_at: "2025-05-20T11:00:00Z" },
  { id: "c-004", first_name: "Giulia", last_name: "Conti", email: "giulia.conti@gmail.com", phone: "+39 347 987 6543", preferred_language: "it", created_at: "2025-06-01T16:00:00Z" },
  { id: "c-005", first_name: "Thomas", last_name: "Müller", email: "t.muller@webmail.de", phone: "+49 170 123 4567", preferred_language: "en", created_at: "2025-07-15T10:00:00Z" },
  { id: "c-006", first_name: "Elena", last_name: "Rossi", email: "elena.rossi@libero.it", phone: "+39 328 456 7890", preferred_language: "it", created_at: "2025-08-01T09:30:00Z" },
];
