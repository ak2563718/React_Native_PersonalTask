import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'

const UserOnly = ({children}) => {
    const { islogin, user } = useSelector((state)=>state.auth);
    const router = useRouter();

    useEffect(()=>{
        if(!islogin || !user){
            router.replace("/login")
        }
    },[islogin, user])

    return children;
  
}

export default UserOnly

