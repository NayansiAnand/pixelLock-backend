# 🔐 PixelLock – Backend

PixelLock is the backend service of a secure image encryption and decryption application. It provides REST APIs to encrypt image files into `.enc` format using AES-256 encryption and decrypt `.enc` files back into their original image format.

---

## 📌 Overview

The backend handles image uploads, performs secure AES-256 encryption and decryption, and communicates with the React frontend through REST APIs.

---

## ✨ Features

- 📁 Upload PNG, JPG, and JPEG images
- 🔒 Encrypt images into `.enc` files
- 🔓 Decrypt `.enc` files back to their original image
- 🔑 Password-based AES-256 encryption
- ⚡ Fast REST API communication
- 🛡️ Input validation and error handling

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- Multer
- Node.js Crypto Module
- CORS
- dotenv

---

## 📂 Project Structure

```
backend/
│
├── routes/
├── uploads/
├── app.js
├── package.json
├── package-lock.json
├── .env
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/your-username/PixelLock-Backend.git
```

### Navigate to the project

```bash
cd PixelLock-Backend
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=5000
```

### Start the development server

```bash
npm run dev
```

The backend will run on:

```
http://localhost:5000
```

---

## 📡 API Endpoints

### Encrypt Image

**POST**

```
/encrypt
```

Uploads an image (`.png`, `.jpg`, `.jpeg`) and returns an encrypted `.enc` file.

---

### Decrypt Image

**POST**

```
/decrypt
```

Uploads an encrypted `.enc` file and returns the original decrypted image.

---

## 🔄 Workflow

```
Image (.png/.jpg)
        │
        ▼
Upload
        │
        ▼
AES-256 Encryption
        │
        ▼
Encrypted (.enc) File
        │
        ▼
Download
```

### Decryption

```
Encrypted (.enc) File
          │
          ▼
Upload
          │
          ▼
AES-256 Decryption
          │
          ▼
Original Image
          │
          ▼
Download
```

---

## 🚀 Future Enhancements

- Hybrid AES + RSA Encryption
- SHA-256 File Integrity Verification
- Batch Image Encryption
- Drag-and-Drop Upload Support
- Secure Cloud Storage Integration

---

## 👩‍💻 Developed By

**Nayansi Anand**

Cybersecurity Internship Project – 2026# 🔐 PixelLock – Backend

PixelLock is the backend service of a secure image encryption and decryption application. It provides REST APIs to encrypt image files into `.enc` format using AES-256 encryption and decrypt `.enc` files back into their original image format.

---

## 📌 Overview

The backend handles image uploads, performs secure AES-256 encryption and decryption, and communicates with the React frontend through REST APIs.

---

## ✨ Features

- 📁 Upload PNG, JPG, and JPEG images
- 🔒 Encrypt images into `.enc` files
- 🔓 Decrypt `.enc` files back to their original image
- 🔑 Password-based AES-256 encryption
- ⚡ Fast REST API communication
- 🛡️ Input validation and error handling

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- Multer
- Node.js Crypto Module
- CORS
- dotenv

---

## 📂 Project Structure

```
backend/
│
├── routes/
├── uploads/
├── app.js
├── package.json
├── package-lock.json
├── .env
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/your-username/PixelLock-Backend.git
```

### Navigate to the project

```bash
cd PixelLock-Backend
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=5000
```

### Start the development server

```bash
npm run dev
```

The backend will run on:

```
http://localhost:5000
```

---

## 📡 API Endpoints

### Encrypt Image

**POST**

```
/encrypt
```

Uploads an image (`.png`, `.jpg`, `.jpeg`) and returns an encrypted `.enc` file.

---

### Decrypt Image

**POST**

```
/decrypt
```

Uploads an encrypted `.enc` file and returns the original decrypted image.

---

## 🔄 Workflow

```
Image (.png/.jpg)
        │
        ▼
Upload
        │
        ▼
AES-256 Encryption
        │
        ▼
Encrypted (.enc) File
        │
        ▼
Download
```

### Decryption

```
Encrypted (.enc) File
          │
          ▼
Upload
          │
          ▼
AES-256 Decryption
          │
          ▼
Original Image
          │
          ▼
Download
```

---

## 🚀 Future Enhancements

- Hybrid AES + RSA Encryption
- SHA-256 File Integrity Verification
- Batch Image Encryption
- Drag-and-Drop Upload Support
- Secure Cloud Storage Integration

---

## 👩‍💻 Developed By

**Nayansi Anand**

Cybersecurity Internship Project – 2026