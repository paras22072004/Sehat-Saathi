import React, { useState, useRef } from 'react';
import './SymptomChecker.css';

// टेक्स्ट-टू-स्पीच फंक्शन
const speakResponse = (response) => {
  if ('speechSynthesis' in window && response) {
    window.speechSynthesis.cancel(); // पहले से चल रही आवाज को रोकें
    const textToSpeak = `hamare  अनुसार, संभावित कारण है ${response.possibleCauses}. सलाह है कि ${response.homeRemedies}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'hi-IN'; // भाषा को हिंदी पर सेट करें
    utterance.rate = 0.95; // बोलने की गति
    window.speechSynthesis.speak(utterance);
  } else {
    console.log("Sorry, your browser does not support text-to-speech.");
  }
};

// आपका मेन कंपोनेंट
const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isListening, setIsListening] = useState(false);
  
  const recognitionRef = useRef(null);

  // Backend से AI की सलाह लेने वाला मुख्य फंक्शन
  const handleCheckSymptoms = async (symptomText) => {
    const textToCheck = symptomText || symptoms;
    
    if (!textToCheck.trim()) {
      setError('कृपया माइक पर क्लिक करके अपने लक्षण बताएं।');
      return;
    }

    setLoading(true);
    setError('');
    setResponse(null);
    window.speechSynthesis.cancel(); // जांच शुरू होने पर बोलना बंद करें

    try {
      // Python Backend को API कॉल
      const apiResponse = await fetch('http://127.0.0.1:5000/diagnose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ symptoms: textToCheck }),
      });

      if (!apiResponse.ok) {
        throw new Error('सर्वर से कनेक्ट नहीं हो पा रहा है।');
      }

      const data = await apiResponse.json();

      // Backend से मिले डेटा को Frontend के फॉर्मेट में बदलना
      const formattedResponse = {
        possibleCauses: data.illness,
        homeRemedies: data.precaution,
        // Backend के जवाब के आधार पर गंभीरता (Severity) तय करना
        severity: data.doctor_needed.toLowerCase().startsWith('हां') ? 'Moderate' : 'Normal',
      };
      
      // गंभीर बीमारियों के लिए अलर्ट
      if (data.illness.toLowerCase().includes('malaria') || data.illness.toLowerCase().includes('dengue')) {
        formattedResponse.severity = 'Serious';
      }

      setResponse(formattedResponse);
      speakResponse(formattedResponse); // AI का जवाब बोलकर सुनाना

    } catch (err) {
      setError('कुछ गड़बड़ हो गई। कृपया बाद में प्रयास करें।');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // वॉइस इनपुट को हैंडल करने वाला फंक्शन
  const handleListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("क्षमा करें, आपका ब्राउज़र वॉइस इनपुट का समर्थन नहीं करता है।");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    
    window.speechSynthesis.cancel();
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognitionRef.current = recognition;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSymptoms(transcript);
      handleCheckSymptoms(transcript); 
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setError("आवाज़ पहचानने में कोई समस्या आई।");
    };
    
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  return (
    <div className="symptom-checker-container">
      <h2>स्मार्ट हेल्थ असिस्टेंट 🤖</h2>
      <p>माइक 🎤 पर क्लिक करके अपने लक्षण बताएं।</p>
      
      <div className="textarea-container">
        <textarea
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="यहां आपके बोले गए लक्षण दिखेंगे..."
          rows="4"
        />
        <button 
          className={`mic-button ${isListening ? 'listening' : ''}`} 
          onClick={handleListen}
          title={isListening ? " सुनना बंद करें" : " बोलना शुरू करें"}
          type="button"
        >
          🎤
        </button>
      </div>
      
      <button className="check-button" onClick={() => handleCheckSymptoms()} disabled={loading || !symptoms}>
        {loading ? 'जांच हो रही है...' : 'सलाह लें'}
      </button>

      {error && <p className="error-message">{error}</p>}

      {response && (
        <div className={`response-card severity-${response.severity?.toLowerCase()}`}>
          <h3>AI का सुझाव:</h3>
          <p><strong>संभावित कारण:</strong> {response.possibleCauses}</p>
          <p><strong>घरेलू उपचार एवं सलाह:</strong> {response.homeRemedies}</p>
          <hr />
          <div className="severity-footer">
            <strong>गंभीरता:</strong> <span className="severity-badge">{response.severity}</span>
          </div>
          
          {response.severity === 'Moderate' && (
            <button className="connect-asha-btn">नज़दीकी आशा वर्कर से संपर्क करें</button>
          )}
          {response.severity === 'Serious' && (
            <div className="urgent-alert">
              <p>⚠️ **तुरंत ध्यान दें!** कृपया नज़दीकी अस्पताल जाएं।</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;