
import {
  Keyboard,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { Link } from 'expo-router'

import ThemedView from '../../components/ThemedView';
import ThemedButton from '../../components/ThemedButton';
import ThemedText from '../../components/ThemedText';
import ThemedInput from '../../components/ThemedInput';
import Spacer from '../../components/Spacer';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { userLogin } from '../../redux/actions/authAction';
import GuestOnly from '../../components/GuestOnly';


const Login = () => {
  const [ email, setEmail ] = useState('');
  const [ password, setPassword] = useState('');
  const dispatch = useDispatch();
  const {  loading } = useSelector((state)=>state.auth)

  const handleLogin =()=>{
    const form ={
      email,
      password
    }
    dispatch(userLogin(form))
  }
 
  return (
    <GuestOnly>
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>

        <View style={styles.content}>

          {/* Header */}
          <View style={styles.header}>
            <ThemedText title style={styles.heading}>
              Welcome Back!
            </ThemedText>

            <ThemedText style={styles.subtitle}>
              Login to continue your journey.
            </ThemedText>
          </View>

          <Spacer height={35} />

          {/* Login Form */}
          <View style={styles.form}>

            <ThemedText style={styles.label}>
              Email Address
            </ThemedText>

            <ThemedInput
              style={styles.input}
              placeholder="Enter your email"
              value = {email}
              onChangeText = {setEmail}
            />

            <Spacer height={20} />

            <ThemedText style={styles.label}>
              Password
            </ThemedText>

            <ThemedInput
              style={styles.input}
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
            />

            <Spacer height={12} />

            {/* Forgot Password */}
            <Pressable style={styles.forgot}>
              <Text style={{
                color: '#2563EB',
                fontWeight: '600',
              }}>
                Forgot Password?
              </Text>
            </Pressable>

            <Spacer height={28} />

            {/* Login Button */}
            <ThemedButton onPress={handleLogin}>
              {loading ? (
                <ActivityIndicator size='small' color='#fff' />
              ):(
                <>
                <ThemedText button style={styles.buttonText}>
                Login
              </ThemedText>
              </>
              )}
            </ThemedButton>

            <Spacer height={25} />

            {/* Signup */}
            <View style={styles.signup} title={true}>
              <ThemedText>
                Don't have an account?
              </ThemedText>

              <Pressable>
                <Text style={{
                  color: "#2563EB",
                  fontWeight: '700',
                }}>
                  {' '}
                  <Link href='/signup'>Sign Up</Link>
                </Text>
              </Pressable>
            </View>

          </View>
        </View>
      </ThemedView>
    </TouchableWithoutFeedback>
    </GuestOnly>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  content: {
    width: '100%',
  },

  header: {
    alignItems: 'center',
  },

  heading: {
    fontSize: 30,
    fontWeight: '800',
  },

  subtitle: {
    fontSize: 14,
    marginTop: 8,
    opacity: 0.7,
  },

  form: {
    width: '100%',
    marginBottom:30,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 9,
  },

  input: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 16,
    opacity: 1,
  },

  forgot: {
    alignSelf: 'flex-end',
    paddingVertical: 5,
  },

  buttonText: {
    fontWeight: '500',
    fontSize: 16,
    textAlign:'center'
  },

  signup: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
