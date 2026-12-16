import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { useSelector } from 'react-redux'
import { THEMES } from '../../constant/Colors';
import UserOnly from '../../components/UserOnly';

const DashboardLayout = () => {
  const { themeColor } = useSelector((state)=>state.general);
  const theme = THEMES[themeColor];
  return (
    <UserOnly>
    <Tabs
    screenOptions={{
    headerShown: false,
    tabBarShowLabel:false,
    tabBarActiveTintColor: '#2563EB',
    tabBarInactiveTintColor: '#94A3B8',                 
    tabBarStyle: {
      backgroundColor: theme.navBackgroundColor,
      height: 55,
      paddingBottom: 8,
      paddingTop: 8,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: '600',
    },
  }}
    >
        <Tabs.Screen name='home' options={{ title:"Home",
            tabBarIcon: ({focused})=>(
                <Ionicons name='home' size={20} color={focused?theme.iconFocusedColor:theme.iconColor}/>
            )
        }} />
        <Tabs.Screen name='addTask' options={{ title:"AddTask",
            tabBarIcon: ({focused})=>(
                <Ionicons name='add' size={20} color={focused?theme.iconFocusedColor:theme.iconColor}/>
            )
        }} />

        <Tabs.Screen name="profile" options={{title:"Profile",
            tabBarIcon: ({focused})=>(
                 <Ionicons name='person' size={20} color={focused?theme.iconFocusedColor:theme.iconColor}/>
            )}}/>
    </Tabs>
  </UserOnly>
  )
}

export default DashboardLayout

