// src/pages/AnalyticsDashboard.js


import React from 'react';


const AnalyticsDashboard = ({ navigate }) => {
 return (
   <div>
     <div className="flex justify-between items-center mb-6">
       <h1 className="text-3xl font-bold">My Dashboard</h1>
       <button
         onClick={() => navigate('test-list')}
         className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
       >
         View All Tests
       </button>
     </div>
     <div className="bg-white p-8 rounded-xl shadow-lg text-center">
       <p className="text-slate-600">Analytics and charts will be displayed here soon.</p>
     </div>
   </div>
 );
};


export default AnalyticsDashboard;
