// src/pages/HomePage.js


import React from 'react';


const FeatureCard = ({ icon, title, description }) => (
   <div className="p-6 rounded-lg text-center">
       <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
           {icon}
       </div>
       <h3 className="text-xl font-bold mb-2">{title}</h3>
       <p className="text-slate-600">{description}</p>
   </div>
);


const HomePage = ({ navigate }) => (
   <div className="text-center">
       <div className="max-w-4xl mx-auto py-16">
           <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-4">Ace Your BIM Interview</h1>
           <p className="text-lg md:text-xl text-slate-600 mb-8">The ultimate platform to practice and perfect your BIM knowledge for your next career move.</p>
           <button onClick={() => navigate('signup')} className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-blue-700 transition-transform hover:scale-105">Get Started for Free</button>
       </div>
       <div className="bg-white py-16">
           <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-4">
               <FeatureCard
                   icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>}
                   title="Realistic Questions"
                   description="Curated questions that reflect real-world interview scenarios and technical challenges."
               />
               <FeatureCard
                   icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>}
                   title="Track Your Progress"
                   description="Analyze your results, identify weak spots, and focus your study efforts effectively."
               />
               <FeatureCard
                   icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>}
                   title="Timed Exams"
                   description="Simulate the pressure of a real interview with timed tests to improve your speed and accuracy."
               />
           </div>
       </div>
   </div>
);


export default HomePage;