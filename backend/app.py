# app.py (Updated to read from dataset.json)

import json
from flask import Flask, request, jsonify
from flask_cors import CORS

# -*- coding: utf-8 -*-
app = Flask(__name__)
CORS(app)
app.config['JSON_AS_ASCII'] = False

# --- AI का नया दिमाग ---
# सर्वर शुरू होते ही JSON फाइल से सारा डेटा लोड कर लेना
def load_illness_data():
    try:
        with open('dataset.json', 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        print("Error: dataset.json not found!")
        return []

# ग्लोबल वेरिएबल में डेटा स्टोर करना ताकि बार-बार फाइल न पढ़नी पड़े
ILLNESS_DATA = load_illness_data()

# --- AI का लॉजिक ---
def diagnose_symptoms(text):
    text = text.lower()
    
    # यह पता लगाना कि यूजर के टेक्स्ट में कौन-कौन से कीवर्ड मिले
    detected_keywords = set()
    for illness in ILLNESS_DATA:
        for keyword in illness['keywords']:
            if keyword in text:
                detected_keywords.add(keyword)

    best_match = None
    highest_score = 0

    # हर बीमारी के लिए स्कोरिंग करना कि वह यूजर के लक्षणों से कितना मेल खाती है
    for illness in ILLNESS_DATA:
        # बीमारी के कीवर्ड्स और यूजर के बताए गए कीवर्ड्स में कितने कॉमन हैं
        match_count = len(detected_keywords.intersection(illness['keywords']))
        
        if match_count > highest_score:
            highest_score = match_count
            best_match = illness

    # अगर कम से कम एक लक्षण भी मैच हुआ है
    if best_match and highest_score > 0:
        return {
            "illness": best_match['illness_name'],
            "precaution": best_match['precaution'],
            "doctor_needed": best_match['doctor_needed']
        }

    # अगर कोई भी लक्षण मैच नहीं हुआ
    return {
        "illness": "Not Diagnosed (पहचान नहीं हो सकी)",
        "precaution": "कृपया अपने लक्षण और स्पष्ट रूप से बताएं या नज़दीकी डॉक्टर से संपर्क करें।",
        "doctor_needed": "जानकारी अपर्याप्त है।"
    }

# --- API Endpoint ---
@app.route('/diagnose', methods=['POST'])
def get_diagnosis():
    data = request.get_json()
    if not data or 'symptoms' not in data:
        return jsonify({"error": "Symptoms not provided"}), 400

    user_symptoms = data['symptoms']
    print(f"Received symptoms: {user_symptoms}") # Debugging के लिए
    
    diagnosis_result = diagnose_symptoms(user_symptoms)
    return jsonify(diagnosis_result)

# --- सर्वर चलाना ---
if __name__ == '__main__':
    app.run(debug=True)