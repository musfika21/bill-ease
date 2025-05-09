import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    onAuthStateChanged,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
} from 'firebase/auth';
import { auth } from '../firebase.init';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // Initialize currentBalance from localStorage or default to 10000
    const [currentBalance, setCurrentBalance] = useState(() => {
        if (typeof window !== 'undefined') {
            const storedUser = JSON.parse(localStorage.getItem('authUser'));
            if (storedUser?.uid) {
                const storedBalance = localStorage.getItem(`balance_${storedUser.uid}`);
                return storedBalance ? parseFloat(storedBalance) : 10000;
            }
        }
        return 10000;
    });

    // Save currentBalance to localStorage when it changes
    useEffect(() => {
        if (user && typeof window !== 'undefined') {
            localStorage.setItem(`balance_${user.uid}`, currentBalance.toString());
        }
    }, [currentBalance, user]);

    // Save user to localStorage for initial balance check
    useEffect(() => {
        if (user && typeof window !== 'undefined') {
            localStorage.setItem('authUser', JSON.stringify({ uid: user.uid }));
        }
    }, [user]);

    // Create user
    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    // Login user
    const signInUSer = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    // Google sign-in
    const googleSignIn = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    };

    // Reset password
    const resetPassword = (email) => {
        return sendPasswordResetEmail(auth, email);
    };

    // Logout
    const logOut = () => {
        setLoading(true);
        if (typeof window !== 'undefined') {
            if (user) {
                localStorage.removeItem(`balance_${user.uid}`);
                localStorage.removeItem(`payments_${user.uid}`);
            }
            localStorage.removeItem('authUser');
        }
        return signOut(auth);
    };

    // Monitor auth state and load balance
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
            if (currentUser && typeof window !== 'undefined') {
                const storedBalance = localStorage.getItem(`balance_${currentUser.uid}`);
                setCurrentBalance(storedBalance ? parseFloat(storedBalance) : 10000);
            } else {
                setCurrentBalance(10000);
            }
        });
        return () => unsubscribe();
    }, []);

    const userInfo = {
        user,
        loading,
        createUser,
        signInUSer,
        googleSignIn,
        currentBalance,
        setCurrentBalance,
        resetPassword,
        logOut,
    };

    return <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>;
};

export default AuthProvider;