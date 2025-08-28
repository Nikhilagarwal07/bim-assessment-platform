// src/App.js
// --- This is the main component that handles routing and state management ---


import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { db, isFirebaseConfigured, sampleTests } from './api/firebase';
import { collection, setDoc, doc, getDocs } from 'firebase/firestore';


// Import Components
import Navbar from './components/Navbar';
import Spinner from './components/Spinner';


// Import Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import TestPage from './pages/TestPage';
import ResultsPage from './pages/ResultsPage';


// --- Main App Component ---
function App() {
   const [page, setPage] = useState('home');
   const [currentTest, setCurrentTest] = useState(null);
   const [testResults, setTestResults] = useState(null);


   const navigate = (pageName) => setPage(pageName);


   const startTest = (test) => {
       setCurrentTest(test);
       navigate('test');
   };


   const finishTest = (results) => {
       setTestResults(results);
       navigate('results');
   };


   const seedDatabase = async () => {
       if (!isFirebaseConfigured) {
           alert("Firebase is not configured. Cannot seed database.");
           return;
       }
       console.log("Checking if tests exist...");
       const testsCollectionRef = collection(db, 'tests');
       const querySnapshot = await getDocs(testsCollectionRef);
       if (querySnapshot.empty) {
           console.log("No tests found. Seeding database...");
           for (const test of sampleTests) {
               try {
                   await setDoc(doc(db, 'tests', test.id), test);
                   console.log(`Added test: ${test.title}`);
               } catch (error) {
                   console.error("Error adding test:", error);
               }
           }
           alert("Database seeded successfully with sample tests!");
       } else {
           console.log("Database already contains tests.");
           alert("Database already has tests. No seeding needed.");
       }
   };


   return (
       <AuthProvider>
           <div className="bg-slate-50 min-h-screen font-sans text-slate-800">
               <Navbar navigate={navigate} seedDatabase={seedDatabase} />
               <main className="p-4 md:p-8">
                   <AppContent
                       page={page}
                       navigate={navigate}
                       startTest={startTest}
                       currentTest={currentTest}
                       finishTest={finishTest}
                       testResults={testResults}
                   />
               </main>
           </div>
       </AuthProvider>
   );

}


// --- Content Renderer ---
const AppContent = ({ page, navigate, startTest, currentTest, finishTest, testResults }) => {
   const { user, loading } = useAuth();


   if (loading) {
       return <div className="text-center p-10"><Spinner /><p>Loading Application...</p></div>;
   }


   if (!isFirebaseConfigured) {
       return <FirebaseConfigWarning />;
   }


   if (user) {
       switch (page) {
           case 'dashboard': return <Dashboard startTest={startTest} />;
           case 'test': return <TestPage test={currentTest} onFinish={finishTest} />;
           case 'results': return <ResultsPage results={testResults} navigate={navigate} />;
           default:
               // Redirect to dashboard if logged in
               return <Dashboard startTest={startTest} />;
       }
   }


   switch (page) {
       case 'login': return <LoginPage navigate={navigate} />;
       case 'signup': return <SignupPage navigate={navigate} />;
       case 'home':
       default: return <HomePage navigate={navigate} />;
   }
};


const FirebaseConfigWarning = () => (
   <div className="max-w-2xl mx-auto mt-10 p-6 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 rounded-lg">
       <h3 className="font-bold text-xl">Firebase Not Configured</h3>
       <p className="mt-2">Please open `src/api/firebase.js` and paste your Firebase project credentials into the `firebaseConfig` object.</p>
   </div>
);


export default App;