import React, { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localStorage";
export const AuthContext = createContext();

const Authprovider = ({ children }) => {
    const[userData,setUserData]=useState(null)
    useEffect(()=>{
        setLocalStorage()
        const {employees,admin}=getLocalStorage()
        setUserData({employees,admin})
    },[])

  return (
    <div>
      <AuthContext.Provider value={userData ? { ...userData, setUserData } : null}>{children}</AuthContext.Provider>
    </div>
  );
};

export default Authprovider;
