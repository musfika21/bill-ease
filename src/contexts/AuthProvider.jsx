import React from 'react';
import { AuthContext } from './AuthContext';

const AuthProvider = ({children}) => {

    // create user


    // const uuserInfo = {

    // }

    return (
        <AuthContext.Provider>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;