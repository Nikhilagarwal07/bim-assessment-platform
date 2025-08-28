// src/api/firebase.js
// --- This file handles all Firebase initialization and exports the services ---


import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


// --- IMPORTANT: PASTE YOUR FIREBASE CONFIGURATION HERE ---
const firebaseConfig = {
  apiKey: "AIzaSyCeDLmPXeePsxdK9oXz92Lw4avUNOtTMEE",
  authDomain: "bim-app-92fde.firebaseapp.com",
  projectId: "bim-app-92fde",
  storageBucket: "bim-app-92fde.firebasestorage.app",
  messagingSenderId: "5944375709",
  appId: "1:5944375709:web:b3974530ba7f9fcd541774",
  measurementId: "G-FV0TEQ35TP"
};

// Firebase config pulled from environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// We check if the API key is still a placeholder to avoid errors.
export const isFirebaseConfigured = firebaseConfig.apiKey !== "YOUR_API_KEY";


let app;
let auth;
let db;


if (isFirebaseConfigured) {
   try {
       app = initializeApp(firebaseConfig);
       auth = getAuth(app);
       db = getFirestore(app);
   } catch (error) {
       console.error("Firebase initialization error:", error);
   }
}


// Export the initialized services to be used in other parts of the app
export { auth, db };


// --- Sample Data to Seed Firestore ---
export const sampleTests = [
   {
       id: 'bim-fundamentals-101',
       title: 'BIM Fundamentals',
       description: 'Test your knowledge on the core concepts and terminology of Building Information Modeling.',
       duration: 15, // minutes
       questions: [
           { text: 'What does BIM stand for?', category: 'BIM Concepts', options: ['Building Information Modeling', 'Building Interactive Model', 'Building Information Management', 'Basic Integrated Model'], correctAnswer: 'Building Information Modeling' },
           { text: 'Which of the following is NOT a primary dimension of BIM?', category: 'BIM Concepts', options: ['3D (Spatial Model)', '4D (Time/Scheduling)', '5D (Cost)', '7D (Acoustics)'], correctAnswer: '7D (Acoustics)' },
           { text: 'What is the main purpose of a Common Data Environment (CDE)?', category: 'Collaboration', options: ['To store final project deliverables only', 'To act as a single source of information for the project', 'To be used exclusively by the project manager', 'To archive old project files'], correctAnswer: 'To act as a single source of information for the project' },
           { text: 'Clash detection is a process primarily used to:', category: 'Coordination', options: ['Identify design conflicts between different models', 'Calculate the total cost of the project', 'Schedule construction tasks', 'Manage facility operations'], correctAnswer: 'Identify design conflicts between different models' },
           { text: 'What does LOD stand for in the context of BIM?', category: 'BIM Concepts', options: ['Level of Detail', 'Level of Development', 'Both A and B', 'Length of Document'], correctAnswer: 'Both A and B' },
       ],
   },
   {
       id: 'revit-essentials-101',
       title: 'Revit Essentials',
       description: 'Assess your understanding of basic tools and concepts in Autodesk Revit.',
       duration: 20,
       questions: [
           { text: 'In Revit, what is a "Family"?', category: 'Revit', options: ['A group of similar projects', 'A collection of elements with a common set of properties', 'A type of view template', 'A project file extension'], correctAnswer: 'A collection of elements with a common set of properties' },
           { text: 'Which file format is used for a Revit project file?', category: 'Revit', options: ['.RVT', '.RFA', '.DWG', '.IFC'], correctAnswer: '.RVT' },
           { text: 'What is the primary function of "Worksets" in Revit?', category: 'Revit', options: ['To organize views and sheets', 'To enable multi-user collaboration on a single model', 'To create custom materials', 'To export data to Excel'], correctAnswer: 'To enable multi-user collaboration on a single model' }
       ],
   },
   {
       id: 'mixed-discipline-01',
       title: 'Mixed Discipline Test (Paper 02)',
       description: 'A sample test covering HVAC, Plumbing, and Engineering Drawing concepts.',
       duration: 25,
       questions: [
           {
               text: 'Choose the correct sequence of refrigerant cycle',
               category: 'HVAC Systems',
               options: [
                   'Compressor >> Condenser >> Expansion Valve >> Evaporator',
                   'Evaporator >> Expansion Valve >> Compressor >> Condenser',
                   'Evaporator >> Condenser >> Expansion Valve >> Compressor',
                   'Compressor >> Evaporator >> Condenser >> Expansion Valve'
               ],
               correctAnswer: 'Compressor >> Condenser >> Expansion Valve >> Evaporator'
           },
           {
               text: 'Which of the following is not a component of packaged air conditioners?',
               category: 'HVAC Systems',
               options: ['Chiller', 'Compressor', 'Condenser', 'Evaporator'],
               correctAnswer: 'Chiller'
           },
           {
               text: 'A cylindrical bucket, 32 cm high and with radius of base 18 cm, is filled with sand...',
               category: 'General Aptitude',
               options: ['12√13 cm', '36 cm', '45 cm', 'None of these'],
               correctAnswer: '36 cm' // Correct radius is 36cm, slant height is 12√13cm. Let's assume the question asks for radius.
           },
           {
               text: 'Size of A3 Sheet is',
               category: 'Engineering Drawing',
               options: ['420 mm x 594 mm', '297 mm x 420 mm', '841 mm x 1189 mm', '210 mm x 297 mm'],
               correctAnswer: '297 mm x 420 mm'
           },
           {
               text: 'The minimum diameter of water service pipe shall be...',
               category: 'Plumbing',
               options: ['1/2-inch', '3/4-inch', '1 inch', '4 inches'],
               correctAnswer: '3/4-inch'
           },
           {
               text: 'Size of A1 sheet is',
               category: 'Engineering Drawing',
               options: ['420x594', '594x841', '297x420', '210x297'],
               correctAnswer: '594x841'
           }
       ]
   }
];
