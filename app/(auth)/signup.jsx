import { ActivityIndicator, Keyboard, Pressable, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native'

import ThemedButton from '../../components/ThemedButton'
import ThemedInput from '../../components/ThemedInput'
import ThemedText from '../../components/ThemedText'
import ThemedView from '../../components/ThemedView'
import Spacer from '../../components/Spacer'
import { Link, useRouter } from 'expo-router'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { userRegister } from '../../redux/actions/authAction'
const signup = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { loading } = useSelector((state)=>state.auth);
  const dispatch = useDispatch();
  const router = useRouter()

  const handleRegister =async()=>{
    try {
        const form ={
          name,
          email,
          password,
        }
        const res = await dispatch(userRegister(form)).unwrap();
        if(res){
          router.replace('/login')
        }
    } catch (error) {
       console.log(error)
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ThemedView style={styles.contaier}>
            <ThemedView style={styles.content}>
                {/* header */}
                <ThemedView style={styles.header}>
                    <ThemedText style={styles.heading}>
                        Register Here.!
                    </ThemedText>
                    <ThemedText style={styles.subtitle}>
                        Register here to continue your journey.
                    </ThemedText>
                </ThemedView>
                <Spacer height={35}/>

                {/* Signup form*/}
            <View style={styles.form}>
                    <ThemedText style={styles.label}>
                        Name:
                    </ThemedText>
                    <ThemedInput value={name} onChangeText={setName} style={styles.input} placeholder='Enter your name'/>

                    <Spacer height={20}/>
                    <ThemedText style={styles.label}>Email</ThemedText>
                    <ThemedInput value={email} onChangeText={setEmail} style={styles.input} placeholder='Enter your email'/>

                    <Spacer height={20}/>
                    <ThemedText style={styles.label}>Password</ThemedText>
                    <ThemedInput value={password} onChangeText={setPassword} style={styles.input} placeholder="Enter your password"/>
                  
                    <Spacer height={28} />
                    <ThemedButton onPress={handleRegister}>
                        {loading ? (
                          <ActivityIndicator size='small' color='#fff' />
                        )
                        :
                        (
                          <ThemedText style={styles.buttonText}>
                            Signup
                        </ThemedText>
                        ) }
                    </ThemedButton>
                <Spacer height={25}/>
                {/* Login navigation*/}
                <View style={styles.login}>
                    <ThemedText title>
                        Already have an Account?
                    </ThemedText>
                    <Pressable>
                    <Text style={{
                        color: "#2563EB",
                        fontWeight: '700',
                    }}>
                        {' '}
                        <Link href='/login'>Login</Link>
                    </Text>
                    </Pressable>
                </View>
            </View>
            </ThemedView>
        </ThemedView>
    </TouchableWithoutFeedback>
  )
}

export default signup

const styles = StyleSheet.create({
    contaier:{
        flex:1,
        justifyContent:'center',
        paddingHorizontal:24,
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
    textAlign:'center',
    color:'#fff'
  },

  login: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
})