import {  View } from 'react-native'
import { THEMES } from '../constant/Colors'
import { useSelector } from 'react-redux';

const ThemedView = ({style, ...props}) => {
    const { themeColor } = useSelector((state)=>state.general);
    const theme = THEMES[themeColor];
   
  return (
    <View style={[{backgroundColor:theme.bgColor},style]} {...props} />
  )
}

export default ThemedView