import {createContext,useContext,useMemo,useState} from 'react';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('dealer_user')||'null')}catch{return null}});
const login=(data)=>{localStorage.setItem('dealer_token',data.token);localStorage.setItem('dealer_user',JSON.stringify(data.user));setUser(data.user)};
const logout=()=>{localStorage.removeItem('dealer_token');localStorage.removeItem('dealer_user');setUser(null)};
const value=useMemo(()=>({user,login,logout,isLoggedIn:!!localStorage.getItem('dealer_token')}),[user]);return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
