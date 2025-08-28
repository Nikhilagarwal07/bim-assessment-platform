// src/pages/TestPage.js


import React, { useState, useEffect } from 'react';


const TestPage = ({ test, onFinish }) => {
   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
   const [answers, setAnswers] = useState({});
   const [timeLeft, setTimeLeft] = useState(test.duration * 60);


   const submitTest = React.useCallback(() => {
       let score = 0;
       test.questions.forEach((q, index) => {
           if (answers[index] === q.correctAnswer) {
               score++;
           }
       });
       onFinish({
           score,
           total: test.questions.length,
           testTitle: test.title,
           answers,
           questions: test.questions
       });
   }, [answers, test, onFinish]);


   useEffect(() => {
       const timer = setInterval(() => {
           setTimeLeft(prevTime => {
               if (prevTime <= 1) {
                   clearInterval(timer);
                   submitTest();
                   return 0;
               }
               return prevTime - 1;
           });
       }, 1000);
       return () => clearInterval(timer);
   }, [submitTest]);


   const handleAnswerSelect = (option) => {
       setAnswers({
           ...answers,
           [currentQuestionIndex]: option,
       });
   };


   const currentQuestion = test.questions[currentQuestionIndex];
   const minutes = Math.floor(timeLeft / 60);
   const seconds = timeLeft % 60;


   return (
       <div className="max-w-3xl mx-auto">
           <div className="bg-white p-8 rounded-xl shadow-lg">
               <div className="flex justify-between items-center mb-6 border-b pb-4">
                   <h1 className="text-2xl font-bold">{test.title}</h1>
                   <div className="text-lg font-semibold bg-red-100 text-red-700 px-4 py-1 rounded-full">
                       {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                   </div>
               </div>
               <div>
                   <p className="text-slate-600 mb-2">Question {currentQuestionIndex + 1} of {test.questions.length}</p>
                   <h2 className="text-xl font-semibold mb-6">{currentQuestion.text}</h2>
                   <div className="space-y-3">
                       {currentQuestion.options.map((option, index) => (
                           <button
                               key={index}
                               onClick={() => handleAnswerSelect(option)}
                               className={`w-full text-left p-4 border rounded-lg transition-all ${answers[currentQuestionIndex] === option ? 'bg-blue-500 text-white border-blue-500 ring-2 ring-blue-300' : 'bg-white hover:bg-slate-50'}`}
                           >
                               {option}
                           </button>
                       ))}
                   </div>
               </div>
               <div className="mt-8 flex justify-between">
                   <button
                       onClick={() => setCurrentQuestionIndex(i => i - 1)}
                       disabled={currentQuestionIndex === 0}
                       className="bg-slate-200 text-slate-700 px-6 py-2 rounded-lg hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
                   >
                       Previous
                   </button>
                   {currentQuestionIndex === test.questions.length - 1 ? (
                       <button onClick={submitTest} className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600">
                           Finish Test
                       </button>
                   ) : (
                       <button
                           onClick={() => setCurrentQuestionIndex(i => i + 1)}
                           className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                       >
                           Next
                       </button>
                   )}
               </div>
           </div>
       </div>
   );
};


export default TestPage;