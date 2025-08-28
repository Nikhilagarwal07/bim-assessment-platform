// src/components/Navbar.js


import React from 'react';
import { signOut } from 'firebase/auth';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../api/firebase';


const Navbar = ({ navigate, seedDatabase }) => {
   const { user } = useAuth();


   const handleLogout = async () => {
       try {
           await signOut(auth);
           navigate('home');
       } catch (error) {
           console.error("Error signing out:", error);
       }
   };


   return (
       <header className="bg-white shadow-md sticky top-0 z-50">
           <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
               <div
                   className="text-2xl font-bold text-blue-600 cursor-pointer"
                   onClick={() => navigate(user ? 'dashboard' : 'home')}
               >
                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-2 -mt-1"><path d="M15 4v8h3.5a2.5 2.5 0 1 1 0 5h-11a2.5 2.5 0 1 1 0-5H11V4h4z"></path><line x1="11" y1="12" x2="15" y2="12"></line></svg>
                   BIMPrep
               </div>
               <div className="flex items-center space-x-4">
                   {user ? (
                       <>
                           <span className="text-slate-600 hidden sm:block">Welcome, {user.email}</span>
                           <button
                               onClick={handleLogout}
                               className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                           >
                               Logout
                           </button>
                       </>
                   ) : (
                       <>
                           <button onClick={() => navigate('login')} className="text-blue-600 font-semibold hover:underline">Login</button>
                           <button onClick={() => navigate('signup')} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Sign Up</button>
                       </>
                   )}
                   <button
                       onClick={seedDatabase}
                       title="Seed database with sample tests if empty"
                       className="bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition-colors text-xs"
                   >
                       <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14m-7-7h14"/></svg>
                   </button>
               </div>
           </nav>
       </header>
   );
};


export default Navbar;
