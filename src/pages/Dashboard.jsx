// src/pages/Dashboard.js


import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db, isFirebaseConfigured, sampleTests } from '../api/firebase';
import Spinner from '../components/Spinner';


const Dashboard = ({ startTest }) => {
   const [tests, setTests] = useState([]);
   const [loading, setLoading] = useState(true);


   useEffect(() => {
       const fetchTests = async () => {
           if (!isFirebaseConfigured) {
               setTests(sampleTests);
               setLoading(false);
               return;
           }
           try {
               const testsCollection = collection(db, 'tests');
               const testSnapshot = await getDocs(testsCollection);
               const testList = testSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
               setTests(testList);
           } catch (error) {
               console.error("Error fetching tests: ", error);
               setTests(sampleTests);
           } finally {
               setLoading(false);
           }
       };


       fetchTests();
   }, []);


   return (
       <div className="max-w-5xl mx-auto">
           <h1 className="text-3xl font-bold mb-6">Available Tests</h1>
           {loading ? (
               <div className="text-center"><Spinner /> <p>Loading tests...</p></div>
           ) : tests.length === 0 ? (
               <div className="bg-white p-6 rounded-lg shadow text-center">
                   <p className="text-slate-600">No tests are available. Click the '+' in the navbar to add sample data.</p>
               </div>
           ) : (
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                   {tests.map(test => (
                       <div key={test.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow flex flex-col">
                           <h2 className="text-xl font-bold text-slate-900 mb-2">{test.title}</h2>
                           <p className="text-slate-600 mb-4 flex-grow">{test.description}</p>
                           <div className="flex justify-between items-center text-sm text-slate-500 mb-4">
                               <span>{test.questions.length} Questions</span>
                               <span>{test.duration} Minutes</span>
                           </div>
                           <button onClick={() => startTest(test)} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors mt-auto">Start Test</button>
                       </div>
                   ))}
               </div>
           )}
       </div>
   );
};


export default Dashboard;