import React, { useState } from 'react';

// Data for the FAQs, including the newly added questions
const faqData = [
  {
    question: 'What is the best time of day to practice yoga?',
    answer: 'The best time is often in the morning to start your day with energy and mindfulness. However, practicing in the evening can be a great way to de-stress after a long day. The most important thing is to choose a time that you can stick with consistently.',
  },
  {
    question: 'Do I need to be flexible to start yoga?',
    answer: 'Absolutely not! This is a common myth. Yoga is for everyone, regardless of current flexibility. In fact, yoga is one of the best ways to safely improve your flexibility and mobility over time.',
  },
  {
    question: 'What should I eat before a yoga class?',
    answer: 'It’s best to practice on a relatively empty stomach. If you need to eat, have a light snack like a piece of fruit or a handful of nuts about 60-90 minutes before your session. Avoid heavy meals.',
  },
  {
    question: 'Can yoga help with weight loss?',
    answer: 'Yes. While it may not burn calories as intensely as high-impact cardio, styles like Vinyasa and Power Yoga build muscle and boost metabolism. More importantly, yoga promotes mindfulness, which can lead to healthier eating habits and reduced stress-related weight gain.',
  },
  // --- NEW QUESTIONS ADDED BELOW ---
  {
    question: 'How important is breathing in yoga?',
    answer: 'Breathing, or "Pranayama," is a fundamental part of yoga. It helps to calm the nervous system, focus the mind, and energize the body. Coordinating your breath with movement is key to a safe and effective practice.',
  },
  {
    question: 'What is the meaning of "Namaste"?',
    answer: '"Namaste" is a respectful greeting in Sanskrit. In the context of yoga, it is often said at the end of class to express gratitude. It essentially means "the divine light in me bows to the divine light in you."',
  },
  {
    question: 'Should I use props like blocks or straps?',
    answer: 'Yes, props are wonderful tools for all levels! They are not a sign of weakness but a way to support your body, find proper alignment, and safely deepen your practice. We encourage using them to make poses more accessible.',
  },
];

// Reusable component for each individual FAQ item
const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-5">
      <dt>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-start justify-between w-full text-left text-gray-700"
        >
          <span className="text-base font-semibold leading-7">{question}</span>
          <span className="flex items-center ml-6 h-7">
            {isOpen ? (
              <svg xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
              </svg>
            ) : (
              <svg xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
              </svg>
            )}
          </span>
        </button>
      </dt>
      <dd
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="pr-12 mt-2">
          <p className="text-base leading-7 text-gray-600">{answer}</p>
        </div>
      </dd>
    </div>
  );
};


const ResourcesPage = () => {
  const [activeTab, setActiveTab] = useState('PDFs');

  const yogaHandbookImg = 'https://via.placeholder.com/300x150/A7F3D0/14532D?Text=Yoga+Handbook';
  const pranayamaHandbookImg = 'https://via.placeholder.com/300x150/A5F3FC/0E7490?Text=Pranayama';

  return (
    <div className="p-4">
      <div className="flex items-center p-1 space-x-2 bg-gray-200 rounded-xl">
        <button onClick={() => setActiveTab('PDFs')} className={`w-full p-2 rounded-lg font-semibold transition-colors ${activeTab === 'PDFs' ? 'bg-blue-500 text-white' : 'text-gray-600'}`}>PDFs</button>
        <button onClick={() => setActiveTab('VIDEOS')} className={`w-full p-2 rounded-lg font-semibold transition-colors ${activeTab === 'VIDEOS' ? 'bg-blue-500 text-white' : 'text-gray-600'}`}>VIDEOS</button>
        <button onClick={() => setActiveTab('FAQs')} className={`w-full p-2 rounded-lg font-semibold transition-colors ${activeTab === 'FAQs' ? 'bg-blue-500 text-white' : 'text-gray-600'}`}>FAQs</button>
      </div>

      <div className="mt-6 space-y-4">
        {activeTab === 'PDFs' && (
          <>
            <div className="p-4 space-y-3 bg-white shadow-md rounded-xl">
              <img src={yogaHandbookImg} alt="Yoga Handbook" className="w-full rounded-lg"/>
              <h3 className="text-lg font-bold text-gray-800">Yoga Handbook</h3>
              <p className="text-sm font-semibold text-gray-500">55+ ASANAS</p>
              <p className="text-gray-600">Achieve greater flexibility and reduce body pain.</p>
              <button className="w-full p-3 font-bold text-white bg-blue-500 rounded-lg">Download</button>
            </div>
            <div className="p-4 space-y-3 bg-white shadow-md rounded-xl">
              <div className="relative">
                <img src={pranayamaHandbookImg} alt="Pranayama Handbook" className="w-full rounded-lg filter brightness-50"/>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="w-12 h-12"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-800">Pranayama Handbook</h3>
              <p className="text-sm font-semibold text-gray-500">10 PRANAYAMS</p>
              <p className="text-gray-600">Breathe better to boost immunity and improve your lung capacity.</p>
              <button className="w-full p-3 font-bold text-white bg-green-500 rounded-lg">Invite 1 friend to unlock</button>
            </div>
          </>
        )}
        {activeTab === 'VIDEOS' && <div className="p-10 text-center text-gray-500 bg-white shadow-md rounded-xl">Video content will appear here.</div>}
        
        {activeTab === 'FAQs' && (
          <div className="p-4 bg-white shadow-md rounded-xl">
            <dl className="divide-y divide-gray-900/10">
              {faqData.map((faq, index) => (
                <FaqItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
};
export default ResourcesPage;