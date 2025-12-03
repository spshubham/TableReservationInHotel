# 🍽️ Restaurant Table Reservation System (Node.js + MongoDB)

A complete **RESTful API** for managing restaurant tables and customer reservations.  
Built using **Node.js**, **Express**, and **MongoDB (Mongoose)**.

This system allows:
- Restaurant staff to manage tables
- Customers to view available slots
- Customers to book, view, and cancel reservations
- Enforcement of capacity limits and no double-booking
- Cancellation rules (configurable)

---

## 🚀 Features

### ✔️ Core Functionalities
- **Create Tables** (table number, capacity, location)
- **Check Availability** per date & time slot
- **Book Reservations** with customer details and guest count
- **View Reservation Details**
- **Cancel Reservation** (with time-based restrictions)

### ✔️ Business Rules Enforced
- Fixed time slots (configurable)
- No table over-capacity
- Double-booking prevention using MongoDB unique index
- Customer details & special requests stored
- Cancellation allowed only before a defined cutoff time

---


