# 🔐 Secure Data Encryption System

A **Streamlit**-based web application that allows users to **securely store and retrieve sensitive data** using encryption and password hashing.

This system uses **Fernet encryption** (from the `cryptography` library) and secure **password hashing** to ensure **data privacy and security**.

---

## 🚀 Features

- **🔐 User Registration & Login**
  - Register with a username and secure password.
  - Passwords are hashed using `pbkdf2_hmac`.

- **📦 Encrypted Data Storage**
  - Data is encrypted with a passphrase using **Fernet**.
  - Encrypted data is stored securely in a JSON file.

- **🔓 Data Retrieval**
  - Decrypt stored data by entering the correct passphrase.

- **🛡️ Security Measures**
  - Password hashing.
  - Lockout after 3 failed login attempts (60-second timeout).
  - No plain-text passwords or data stored.

---

## 🧰 Installation

### ✅ Prerequisites

- Python 3.x
- Virtual environment (recommended)

### 📥 Steps to Install

1. **Clone the repository**

```bash
git clone <repository_url>
cd Secure-Data-Encryption-System
