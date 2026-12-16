import { useRouter } from "expo-router"
import { useEffect } from "react";
import { useSelector } from "react-redux";


const GuestOnly = ({children}) => {
    const router = useRouter();
    const { user, islogin } = useSelector((state)=>state.auth);
   
    useEffect(()=>{
        if(user && islogin){
            router.replace('/(dashboard)/home')
        }
    },[user,islogin])
 
    return children;
}

export default GuestOnly

