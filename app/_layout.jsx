import '../lib/interceptor'
import {  StyleSheet} from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { Stack } from 'expo-router'
import { Provider } from 'react-redux'
import store from '../redux/store'
import AppHeader from './AppHeader'
import { SafeAreaView } from 'react-native-safe-area-context'
import AuthCheck from '../components/AuthCheck'

const RootLayout = () => {
  return (
    <Provider store={store}>
      <AuthCheck>
          <SafeAreaView style={{flex:1}}>
            <StatusBar value='auto' />
              <Stack
              screenOptions={{headerShown:false}}
              >
              </Stack>
          </SafeAreaView>
      </AuthCheck>
   </Provider>
   
  )
}

export default RootLayout

const styles = StyleSheet.create({})