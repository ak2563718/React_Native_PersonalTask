import { Image, StyleSheet, Text, View } from 'react-native';

import LightImage from '../assets/tasks-light2.png';
import DarkImage from '../assets/tasks-dark2.png';
import { useSelector } from 'react-redux';

import ThemedView from '../components/ThemedView';
import Spacer from '../components/Spacer';
import ThemedButton from '../components/ThemedButton';
import { Link, useRouter } from 'expo-router';
import { THEMES } from '../constant/Colors';

const Index = () => {
  const { themeColor } = useSelector((state) => state.general);
  const theme = THEMES[themeColor]
  const router = useRouter();

  const handleStarted=()=>{
    router.push('/login')
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>

        {/* Illustration */}
        <Image
          source={!themeColor ? DarkImage : LightImage}
          style={styles.image}
          resizeMode="contain"
        />

        <Spacer height={70} />

        {/* Heading */}
        <Text style={[
          styles.heading,
          { color: theme.buttonColor }
        ]}>
          Manage Your <Text style={{ color: themeColor ? '#c18ad7' : '#49debd'}}>Tasks...</Text>
        </Text>

        <Spacer height={12} />

        {/* Subtitle */}
        <Text style={[
          styles.subtitle,
          { color: themeColor ? '#cb9efa' : '#64748B' }
        ]}>
          Stay organized, stay focused, and take control of your day.
          {'\n'}
          Manage your tasks effortlessly and get more done every day.
        </Text>

        <Spacer height={55} />

        {/* Get Started Button */}
        <ThemedButton onPress={handleStarted} style={{width:'80%',padding:15}}>
          <Text style={styles.buttonText}>
            Get Started
          </Text>
        </ThemedButton>
        <Spacer height={20} />
       <Link href="/home" style={{color:'#ffff'}}>Dashboard</Link>
      </View>
    </ThemedView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  content: {
    width: '100%',
    alignItems: 'center',
  },

  image: {
    width: '100%',
    height: 300,
    borderRadius:15,
  },

  heading: {
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.3,
  },

  subtitle: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 18,
    width:'70%',
    textAlign: 'center',
    paddingHorizontal: 5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    textAlign:"center",
    letterSpacing: 0.4,
  },
});
