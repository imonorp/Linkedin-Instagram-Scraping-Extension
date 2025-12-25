# 🔍 Profile Scraper – Chrome Extension & Node.js Backend

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-Backend-black?logo=express)
![Sequelize](https://img.shields.io/badge/Sequelize-ORM-blue?logo=sequelize)
![MySQL](https://img.shields.io/badge/MySQL-Database-orange?logo=mysql)
![Chrome Extension](https://img.shields.io/badge/Chrome%20Extension-MV3-yellow?logo=google-chrome)

A full-stack scraping system that extracts **LinkedIn** and **Instagram** profile data using a **Chrome Extension (Manifest V3)** and processes it through a **Node.js + Express backend**, storing structured results in **MySQL** via **Sequelize ORM**.

---

## ✨ Features

- Chrome Extension (Manifest V3)
- Manual login supported (no automation abuse)
- Captures and sends full page HTML to backend
- Automatic platform detection (LinkedIn / Instagram)
- Server-side scraping using Cheerio
- Structured JSON data storage in MySQL
- Clean popup UI with success / error feedback

---

## 🧩 Supported Platforms

| Platform | Status |
|--------|--------|
| LinkedIn Profiles (`/in/*`) | ✅ Supported |
| Instagram Profiles | ✅ Supported |
| Posts / Reels | ❌ Not supported |

---

## 🛠️ Tech Stack

**Frontend**
- JavaScript
- Chrome Extensions API (Manifest V3)
- HTML, CSS

**Backend**
- Node.js
- Express.js
- Sequelize ORM
- MySQL
- Cheerio

---

## 📊 Extracted Data

**LinkedIn**
- Name
- Headline
- Location
- About section
- Followers count

**Instagram**
- Username
- Display name
- Bio
- Posts
- Followers
- Following

---

## ⚙️ Setup

### Backend

```bash
npm install
node server.js
Backend runs at:

http://localhost:4000


Ensure MySQL is running and the database is created before starting the server.

Chrome Extension

Open Chrome → chrome://extensions

Enable Developer Mode

Click Load unpacked

Select the extension directory

🔄 How It Works

User opens a LinkedIn or Instagram profile page

Chrome Extension captures the page HTML

HTML is sent to the backend API

Backend detects platform and scrapes data

Scraped data is stored in MySQL

Success message is shown in the popup

⚠️ Notes & Disclaimer

Manual login is required

Works only on public profile pages

DOM changes on LinkedIn/Instagram may break selectors

No CAPTCHA bypass or automated login

Intended strictly for educational and learning purposes

🌱 Future Enhancements

Admin dashboard to view scraped profiles

Export data to CSV / JSON

Authentication & access control

Puppeteer-based scraping for dynamic content