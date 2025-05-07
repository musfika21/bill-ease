// import React, { use } from 'react';
// import { Navigate, useLocation } from 'react-router';
// import { AuthContext } from '../../contexts/AuthContext';

// const PrivateRoutes = ({ children }) => {

//     // const {user, loading} = use(AuthContext);
//     const location = useLocation();
//     // console.log(location.pathname)

//     if(loading){
//         return <span className="loading loading-infinity loading-xl"></span>
//     }
    
//     if(!user){
//         return <Navigate state={location?.pathname} to='/login'></Navigate>
//     }

//     return children;
// };

// export default PrivateRoutes;