import {createContext,useContext,useState,useEffect} from 'react';
const C=createContext();const load=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}};
export const StoreProvider=({children})=>{
const [user,setUser]=useState(load('uc_user',null));const [orders,setOrders]=useState(load('uc_orders',[]));
useEffect(()=>{localStorage.uc_user=JSON.stringify(user)},[user]);useEffect(()=>{localStorage.uc_orders=JSON.stringify(orders)},[orders]);
const addOrder=o=>{const order={id:'UC'+Math.floor(10000+Math.random()*89999),created:Date.now(),status:'confirmed',...o};setOrders(a=>[order,...a]);return order};
const cancel=id=>setOrders(a=>a.map(o=>o.id===id?{...o,status:'cancelled'}:o));
return <C.Provider value={{user,setUser,orders,addOrder,cancel}}>{children}</C.Provider>};
export const useStore=()=>useContext(C);
