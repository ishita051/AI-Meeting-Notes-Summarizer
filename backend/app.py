import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import requests
import json

load_dotenv()

app = Flask(__name__)
CORS(app)

# Groq API configuration
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy"})

@app.route('/api/summarize', methods=['POST'])
def summarize_text():
    try:
        if not GROQ_API_KEY:
            return jsonify({"error": "Groq API key not configured"}), 500
            
        data = request.get_json()
        transcript = data.get('transcript', '')
        custom_prompt = data.get('custom_prompt', '')
        
        if not transcript.strip():
            return jsonify({"error": "Transcript is required"}), 400
        
        # Build the prompt
        base_prompt = "Please summarize the following meeting transcript:"
        if custom_prompt:
            base_prompt = f"Please summarize the following meeting transcript with these specific instructions: {custom_prompt}"
        
        full_prompt = f"{base_prompt}\n\nTranscript:\n{transcript}"
        
        # Prepare request to Groq API
        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json",
        }
        
        payload = {
            "messages": [
                {
                    "role": "user",
                    "content": full_prompt
                }
            ],
            "model": "llama3-8b-8192",
            "max_tokens": 1000,
            "temperature": 0.7
        }
        
        # Make request to Groq API
        response = requests.post(GROQ_API_URL, headers=headers, json=payload)
        
        if response.status_code != 200:
            return jsonify({"error": f"Groq API error: {response.text}"}), 500
        
        response_data = response.json()
        summary = response_data['choices'][0]['message']['content']
        
        return jsonify({
            "summary": summary,
            "success": True
        })
        
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/send-email', methods=['POST'])
def send_email():
    try:
        data = request.get_json()
        recipients = data.get('recipients', [])
        subject = data.get('subject', 'Meeting Summary')
        summary = data.get('summary', '')
        
        if not recipients or not summary:
            return jsonify({"error": "Recipients and summary are required"}), 400
        
        # Note: For demo purposes, we'll just return success
        # In production, integrate with SendGrid, Mailgun, or SMTP
        
        # Simulate email sending
        return jsonify({
            "message": f"Summary sent to {len(recipients)} recipient(s)",
            "success": True,
            "recipients": recipients
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)