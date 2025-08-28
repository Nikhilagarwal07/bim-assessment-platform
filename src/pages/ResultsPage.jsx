// src/pages/ResultsPage.js


import React, { useEffect } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { db, isFirebaseConfigured } from '../api/firebase';


const ResultsPage = ({ results, navigate }) => {
   const { score, total, testTitle, answers, questions } = results;
   const percentage = Math.round((score / total) * 100);
   const { user } = useAuth();
  
   useEffect(() => {
       const saveResults = async () => {
           if (user && isFirebaseConfigured) {
               try {
                   const resultsCollectionRef = collection(db, `users/${user.uid}/results`);
                   await addDoc(resultsCollectionRef, {
                       testTitle,
                       score,
                       total,
                       percentage,
                       timestamp: new Date(),
                       answers
                   });
               } catch (error) {
                   console.error("Error saving results: ", error);
               }
           }
       };
       saveResults();
   }, [user, results, testTitle, score, total, percentage, answers]);


   return (
       <div className="max-w-4xl mx-auto">
           <div className="bg-white p-8 rounded-xl shadow-lg text-center">
               <h1 className="text-3xl font-bold mb-2">Test Results: {testTitle}</h1>
               <p className="text-5xl font-extrabold my-6" style={{ color: percentage >= 70 ? '#10B981' : percentage >= 50 ? '#F59E0B' : '#EF4444' }}>
                   {percentage}%
               </p>
               <p className="text-2xl text-slate-700">You scored <span className="font-bold">{score}</span> out of <span className="font-bold">{total}</span></p>
               <button onClick={() => navigate('dashboard')} className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                   Back to Dashboard
               </button>
           </div>
          
           <div className="bg-white p-8 rounded-xl shadow-lg mt-8">
               <h2 className="text-2xl font-bold mb-4">Review Your Answers</h2>
               <div className="space-y-6">
                   {questions.map((q, index) => {
                       const userAnswer = answers[index];
                       const isCorrect = userAnswer === q.correctAnswer;
                       return (
                           <div key={index} className="border-b pb-4">
                               <p className="font-semibold">{index + 1}. {q.text}</p>
                               <p className={`mt-2 p-2 rounded-md ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                   Your answer: <span className="font-bold">{userAnswer || 'Not answered'}</span>
                                   {!isCorrect && <span className="block mt-1">Correct answer: <span className="font-bold">{q.correctAnswer}</span></span>}
                               </p>
                           </div>
                       );
                   })}
               </div>
           </div>
       </div>
   );
};


export default ResultsPage;