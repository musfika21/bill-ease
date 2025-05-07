import React from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth } from '../firebase.init';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {

    // create user
    const createUser = (email, password) =>{
        return createUserWithEmailAndPassword(auth, email, password);
    }

    // login user
    const signInUSer = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password)
    }

    // google sign in
    const googleSignIn = () =>{
        return signInWithPopup(auth, googleProvider);
    }

    const userInfo = {
        createUser,
        signInUSer,
        googleSignIn
    }

    return (
        <AuthContext.Provider value={userInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;