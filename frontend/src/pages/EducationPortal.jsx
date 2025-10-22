import React from 'react';
import './EducationPortal.css';

const educationTopics = [
  {
    title: "Handwashing & Sanitation",
    description: "Haath dhona aur saaf-safai ke sahi tarike sikhein. Swachh haath infections aur diseases se bachav karte hain.",
    icon: "🧼",
  },
  {
    title: "First Aid Basics",
    description: "Choti choton ya chot lagne par turant aur sahi madad kaise dein, ye jankari prapt karein.",
    icon: "🩹",
  },
  {
    title: "Nutrition for Kids & Mothers",
    description: "Bachhon aur maaon ke liye poshtik aur santulit aahar ke fayde aur tips.",
    icon: "🍎",
  },
  {
    title: "Mental Health Awareness",
    description: "Maanasik swasthya ko samjhein aur tanav, anxiety aur depression se nipatne ke tarike.",
    icon: "🧠",
  },
  {
    title: "Vaccination Schedule",
    description: "Bachchon ke liye zaruri teekakaran ka samay aur faayde samjhein.",
    icon: "💉",
  },
  {
    title: "Common Illness & Prevention",
    description: "Dengue, malaria, flu aur anya common illnesses se bachav aur preventive measures.",
    icon: "🦠",
  },
  {
    title: "Maternal Health",
    description: "Garbhavastha aur delivery ke dauran suraksha aur swasthya tips aur precautions.",
    icon: "🤰",
  },
  {
    title: "Child Development & Growth",
    description: "Bachchon ki age-wise growth aur development ke important milestones samjhein.",
    icon: "👶",
  }
];

const EducationPortal = () => {
  return (
    <div className="education-portal-container">
      <h1>Health Awareness Portal (स्वास्थ्य जागरूकता)</h1>
      <p>
        Ye portal aapko swasthya aur hygiene se judi zaruri jaankari deta hai. Har topic me practical tips aur basic awareness diya gaya hai.
      </p>

      <div className="topics-grid">
        {educationTopics.map((topic, index) => (
          <div key={index} className="topic-card">
            <div className="topic-icon">{topic.icon}</div>
            <h3>{topic.title}</h3>
            <p>{topic.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationPortal;