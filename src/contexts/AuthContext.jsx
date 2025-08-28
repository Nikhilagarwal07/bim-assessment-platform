// src/contexts/AuthContext.js
// --- This context provides user authentication state to the entire app ---


import React, { useState, useEffect, createContext, useContext } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../api/firebase';


const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null);
   const [loading, setLoading] = useState(true);


   useEffect(() => {
       if (!isFirebaseConfigured) {
           setLoading(false);
           return;
       }
       const unsubscribe = onAuthStateChanged(auth, (user) => {
           setUser(user);
           setLoading(false);
       });
       return () => unsubscribe();
   }, []);


   const value = { user, loading };


   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


export const useAuth = () => {
   return useContext(AuthContext);
};

