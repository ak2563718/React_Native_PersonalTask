
import { useDispatch, useSelector } from "react-redux";
import { userRefreshToken } from "../redux/actions/authAction";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";

const AuthCheck = ({ children }) => {
  const dispatch = useDispatch();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const sessionCheck = async () => {
      try {
        const refreshToken =
          await SecureStore.getItemAsync("refreshToken");
          
        if (!refreshToken) return;

       const res = await dispatch(userRefreshToken({refreshToken})).unwrap();
     

      } catch (error) {
        console.log("Session initialization failed:", error);
      } finally {
        setIsChecking(false);
      }
    };

    sessionCheck();
  }, [dispatch]);

  
  if (isChecking) {
    return null; // Replace with your splash/loading screen
  }

  return children;
};

export default AuthCheck;


