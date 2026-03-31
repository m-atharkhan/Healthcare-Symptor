# 🩺 Healthcare Symptom Checker (AI Powered)

## 🚀 Overview

The Healthcare Symptom Checker is a full-stack web application that allows users to input their symptoms and receive AI-generated insights including possible conditions, severity level, recommendations, and guidance on when to consult a doctor.

This project is built for **educational purposes only** and does not provide medical diagnosis.

---

## ✨ Features

* 🧠 AI-powered symptom analysis using Groq
* 📋 Structured output (conditions, severity, recommendations, doctor advice)
* 🕒 History tracking of previous queries
* 🎨 Modern UI with Tailwind CSS
* ⚡ Fast and responsive experience
* ⚠️ Built-in medical disclaimer for safe usage

---

## 🏗️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)

### AI Integration

* Groq API
* Model: `openai/gpt-oss-120b`

---

## 📂 Project Structure

```
backend/
│── config/
│── controllers/
│── models/
│── routes/
│── server.js

frontend/
│── src/
│── public/
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/m-atharkhan/Healthcare-Symptor.git
cd Healthcare-Symptor
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create a `.env` file:

```
MONGO_URI=your_mongodb_connection
GROQ_API_KEY=your_groq_api_key
```

Run backend:

```
npm start
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🌐 Usage

1. Open the app in your browser
2. Enter symptoms (e.g., fever, headache, fatigue)
3. Click **Analyze Symptoms**
4. View:

   * Possible conditions
   * Severity level
   * Recommendations
   * Doctor consultation advice

---

## 🔄 API Endpoints

### POST `/analyze`

* Input: `{ symptoms: string }`
* Output:

```
{
  "result": {
    "conditions": [],
    "severity": "",
    "recommendations": [],
    "doctorAdvice": "",
    "disclaimer": ""
  }
}
```

---

### GET `/history`

* Returns all previous symptom analyses

---

## ⚠️ Disclaimer

This application is intended for **educational purposes only**.

It does not provide medical advice, diagnosis, or treatment.
Always consult a qualified healthcare professional for medical concerns.

---

## 🎯 Evaluation Highlights

* Clean MVC backend architecture
* Robust error handling
* Structured LLM output
* Safety-focused design
* Modern responsive UI

---

## 📹 Demo

(Add your demo video link here)

---

## 📸 Screenshots

(Add screenshots here)

---

## 🤝 Contribution

Feel free to fork this repository and improve it.

---

## 📜 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

Mohammad Athar
