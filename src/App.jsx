import {Routes,Route,Navigate,useLocation} from 'react-router-dom';import {useEffect} from 'react';
import Layout from './components/Layout.jsx';import {useStore} from './store.jsx';
import Home from './pages/Home.jsx';
import Ride from './pages/Ride.jsx';
import Delivery from './pages/Delivery.jsx';
import DeliveryBook from './pages/DeliveryBook.jsx';
import Earn from './pages/Earn.jsx';
import Business from './pages/Business.jsx';
import Company from './pages/Company.jsx';
import {Login,Register} from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Order from './pages/Order.jsx';
const Guard=({children})=>{const {user}=useStore();
return user?children:<Navigate to="/login" replace/>};
export default function App()
{const {pathname}=useLocation();
useEffect(()=>window.scrollTo(0,0),[pathname]);
return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="ride" element={<Ride/>}/><Route path="delivery" element={<Delivery/>}/><Route path="delivery/book" element={<DeliveryBook/>}/><Route path="earn" element={<Earn/>}/><Route path="business" element={<Business/>}/><Route path="company" element={<Company/>}/>
<Route path="login" element={<Login/>}/><Route path="register" element={<Register/>}/><Route path="dashboard" element={<Guard><Dashboard/></Guard>}/><Route path="order/:id" element={<Order/>}/><Route path="*" element={<Navigate to="/"/>}/></Route></Routes>}
