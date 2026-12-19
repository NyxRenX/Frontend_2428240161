import {Navigate,useLocation} from 'react-router-dom';import {useAuth} from '../context/AuthContext';
export default function ProtectedRoute({children,admin=false}){const {user,isLoggedIn}=useAuth();const loc=useLocation();if(!isLoggedIn||!user)return <Navigate to="/login" state={{from:loc}} replace/>;if(admin&&user.role!=='admin')return <Navigate to="/dashboard" replace/>;return children}
