import { Pressable, StyleSheet, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { THEMES } from '../constant/Colors'

import ThemedView from '../components/ThemedView'
import { useDispatch, useSelector } from 'react-redux'
import { toggleDarkMode } from '../redux/slices/generalSlices'

const AppHeader = () => {
    const { darkMode } = useSelector((state)=> state.general)
    const theme = darkMode ? THEMES.dark : THEMES.light;
    const dispatch = useDispatch()
    const toggelDarkMode =()=>{
        dispatch(toggleDarkMode())
    }
  return (
    <ThemedView style={styles.container}>
      <View style={styles.headerContent}>
        {/* Theme Toggle */}
        <Pressable
        onPress={toggelDarkMode}
          style={[
            styles.themeButton,
          ]}
        >
          <Ionicons
            size={18}
            name={darkMode?'sunny':'moon'}
            color={theme.text}
          />
        </Pressable>

      </View>
    </ThemedView>
  );
}

export default AppHeader

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 20,
    
  },

  headerContent: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
});