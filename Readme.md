# 🤖 AI Meeting Notes Summarizer

A full-stack application that uses AI to summarize meeting transcripts and share them via email.

---

## ✨ Features

### 🔥 Core Functionality

- **📄 File Upload:** Upload `.txt` files or paste meeting transcripts directly.
- **🧠 AI-Powered Summarization:** Uses Groq's Llama3-8B model for intelligent summarization.
- **🎯 Custom Prompts:** Tailor summaries with specific instructions.
    - _Examples:_
        - "Summarize in bullet points for executives"
        - "List only action items and deadlines"
        - "Focus on technical decisions"
- **✏️ Editable Summaries:** Edit AI-generated summaries before sharing.
- **📧 Email Sharing:** Share summaries with multiple recipients (mock implementation).

### 🛠️ Technical Features

- **React Frontend:** Clean, responsive UI with component-based architecture.
- **Python Flask Backend:** RESTful API with error handling.
- **Real-time Processing:** Live feedback and loading states.
- **File Support:** Text file upload with drag & drop.
- **Cross-Origin Support:** CORS enabled for development.

---

## 🏗️ Project Structure

```
meeting-notes-app/
├── frontend/                 # React Application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── FileUpload.js      # File upload component
│   │   │   ├── SummaryEditor.js   # Editable summary display
│   │   │   └── EmailShare.js      # Email sharing interface
│   │   ├── App.js                 # Main application
│   │   ├── index.js               # React entry point
│   │   └── App.css                # Styling
│   ├── package.json
│   └── .env
├── backend/                  # Python Flask API
│   ├── app.py                # Main Flask application
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Environment variables
├── README.md
└── .gitignore
```

---

## 🚀 Quick Start

### **Prerequisites**

- **Node.js** (v16 or higher)
- **Python** (3.8 or higher)
- **Groq API Key** (get from [console.groq.com](https://console.groq.com/))

---

### **1. Clone & Setup**

```bash
# Create project directory
mkdir meeting-notes-app
cd meeting-notes-app

# Create subdirectories
mkdir backend frontend
```

---

### **2. Backend Setup**

```bash
cd backend

# Install dependencies
pip install Flask==2.3.3 Flask-CORS==4.0.0 python-dotenv==1.0.0 requests==2.31.0

# Create environment file
echo "GROQ_API_KEY=your_groq_api_key_here" > .env
echo "FLASK_ENV=development" >> .env

# Add your actual Groq API key to .env file
# Get key from: https://console.groq.com/

# Run the server
python app.py
```

_Backend will run on:_ `http://localhost:5000`

---

### **3. Frontend Setup**

```bash
# Open new terminal
cd frontend

# Initialize React app
npx create-react-app .
npm install axios

# Start the development server
npm start
```

_Frontend will run on:_ `http://localhost:3000`

---

## 📋 Usage

**Step 1: Input Meeting Data**
- **Upload File:** Click to upload a `.txt` file with meeting transcript
- **OR Paste Text:** Directly paste meeting notes in the text area

**Step 2: Customize Summary**
- (Optional) Add custom instructions in the prompt field  
  _Examples:_
    - "Create executive summary with key decisions"
    - "List all action items with owners and deadlines"
    - "Focus on technical discussions and solutions"

**Step 3: Generate Summary**
- Click `Generate Summary` button
- AI will process your transcript using Groq's Llama3-8B model
- Wait for the summary to appear (usually 2-5 seconds)

**Step 4: Edit & Share**
- **Edit:** Modify the generated summary as needed
- **Share:** Enter email addresses (comma-separated) and click `Send Email`

---

## 🔧 API Endpoints

### Health Check

```
GET /api/health
```

---

### Generate Summary

```
POST /api/summarize
Content-Type: application/json

{
  "transcript": "Meeting transcript text...",
  "custom_prompt": "Summarize in bullet points"
}
```

---

### Send Email (Mock)

```
POST /api/send-email
Content-Type: application/json

{
  "recipients": ["user1@company.com", "user2@company.com"],
  "subject": "Meeting Summary - Q4 Planning",
  "summary": "Generated summary content..."
}
```

---

## ⚠️ Important Notes

### 📧 Email Functionality

- **Current Status:** The email feature is a mock implementation - it shows success messages but doesn't send actual emails.
- **To Enable Real Emails:** See the Email Integration Guide below.

### 🔐 Environment Variables

**Required:**
- `GROQ_API_KEY`: Your Groq API key from [console.groq.com](https://console.groq.com/)

**Optional (for real email):**
- `GMAIL_EMAIL`: Your Gmail address
- `GMAIL_PASSWORD`: Gmail app password

---

## 📧 Email Integration

### Current Limitation

The application currently simulates email sending. You'll see "Email sent successfully" messages, but no actual emails are delivered.

---

### Enable Real Email Sending

**Option 1: Gmail SMTP (Quick Setup)**

Update `backend/.env`:

```env
GROQ_API_KEY=your_groq_key
GMAIL_EMAIL=your_email@gmail.com
GMAIL_PASSWORD=your_app_password
```

**Generate Gmail App Password:**
1. Go to Google Account Security
2. Enable 2-Step Verification
3. Go to App Passwords → Generate password for "Mail"
4. Use this 16-character password (not your regular Gmail password)

**Replace Email Function in `backend/app.py`:**

```python
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

@app.route('/api/send-email', methods=['POST'])
def send_email():
    # Implementation code here...
    # (Full code available in project files)
```

---

**Option 2: SendGrid (Recommended for Production)**

- Sign up at [SendGrid](https://sendgrid.com/) (100 free emails/day)
- Get API key and add to `.env`
- Install: `pip install sendgrid`
- Implement SendGrid integration (code available in project files)

---

**Option 3: Other Email Services**

- **Mailgun:** Similar to SendGrid
- **Amazon SES:** AWS email service
- **Custom SMTP:** Your own email server

---

## 🧪 Sample Data

### Test Transcript

```
Meeting: Q4 Planning Session
Date: March 15, 2024
Attendees: Sarah (Product Manager), Mike (Engineering Lead), Lisa (Marketing)

Sarah: Let's discuss our mobile app development progress...
Mike: We're 75% complete with iOS version. Beta testing by April 10th...
Lisa: We need 3 weeks lead time for marketing campaign...
[Continue with full meeting transcript...]
```

### Test Prompts

- "Summarize key decisions and action items"
- "Create executive brief with main outcomes"
- "List technical milestones and deadlines"
- "Focus on marketing and launch strategy"

---
