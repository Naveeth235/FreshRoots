# FreshRoots – Online Marketplace for Local Sellers

FreshRoots is a full-stack e-commerce platform designed to connect **local sellers** such as farmers, bakers, and small businesses directly with buyers.  
It enables a marketplace experience with **area-based product listings**, making it easier for buyers to find nearby sellers and helping small businesses grow.  

---

## 🚀 Features

- 🛒 **E-commerce Essentials** – Product catalog, shopping cart, checkout, and order management.  
- 🏪 **Marketplace Functionality** – Seller registration, admin approval workflows, and role-based dashboards (Admin/Seller/Customer).  
- 📍 **Area-Based Listings** – Buyers can browse products available in their local area for better accessibility.  
- 🔐 **Secure Authentication** – JWT-based login with role-based access control.  
- 📦 **Order Tracking** – Buyers can track their orders, while sellers can manage their sales.  
- 💾 **Database Persistence** – MongoDB for scalable and fast data handling.  
- ⚡ **Responsive UI** – React frontend with smooth navigation and modern design.  

---

## 🛠️ Tech Stack

**Backend:** Java Spring Boot, REST APIs, JWT, Spring Security  
**Frontend:** React, JavaScript, HTML, CSS  
**Database:** MongoDB  
**Architecture:** REST-based, scalable APIs  
**Tools:** Git, Postman (for API testing), Docker (optional for containerization)  

---

## 📂 Project Structure

```bash
FreshRoots/
│── backend/          # Spring Boot microservices
│   ├── src/
│   └── pom.xml
│
│── frontend/         # React application
│   ├── src/
│   └── package.json
│
│── docs/             # Documentation & API specs
│── README.md
````

## 🔒 Authentication & Roles

* **Admin** → Approves sellers, manages users and marketplace.
* **Seller** → Lists products, views and manages their own orders.
* **Customer** → Browses products, adds to cart, and places orders.

---

## 📌 Future Enhancements

* Payment gateway integration (Stripe/PayPal).
* Advanced filtering & search.
* Notifications (email/SMS) for order updates.
* Analytics dashboard for sellers.

---

## 📄 License

This project is licensed under the MIT License – feel free to use and modify it.

```
