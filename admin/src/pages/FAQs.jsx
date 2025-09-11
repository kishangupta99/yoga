import React from 'react';

const FAQs = () => {
    const faqs = [
        { q: "How do I join a live class?", a: "Simply click the link provided in the 'Live Classes' section at the scheduled time." },
        { q: "Can I access recorded sessions?", a: "Yes, all recorded sessions are available in the 'Resources' section under Videos." },
    ];

    return (
    <div>
        <h1 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">Manage FAQs</h1>
        <div className="p-4 mb-8 bg-white rounded-lg shadow-md md:p-6">
            <h2 className="mb-4 text-xl font-semibold">Add New FAQ</h2>
            <form className="space-y-4">
                <div>
                    <label htmlFor="question" className="block text-sm font-medium text-gray-700">Question</label>
                    <input type="text" id="question" className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm"/>
                </div>
                <div>
                    <label htmlFor="answer" className="block text-sm font-medium text-gray-700">Answer</label>
                    <textarea id="answer" rows="3" className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm"></textarea>
                </div>
                <button type="submit" className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Add FAQ</button>
            </form>
        </div>
        
        <div className="p-4 bg-white rounded-lg shadow-md md:p-6">
            <h2 className="mb-4 text-xl font-semibold">Existing FAQs</h2>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <details key={index} className="p-4 border rounded-lg cursor-pointer">
                        <summary className="font-semibold">{faq.q}</summary>
                        <p className="mt-2 text-gray-600">{faq.a}</p>
                    </details>
                ))}
            </div>
        </div>
    </div>
    );
};

export default FAQs;