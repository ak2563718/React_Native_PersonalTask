import { Pressable } from 'react-native'
import { THEMES } from '../constant/Colors';
import { useSelector } from 'react-redux';

const ThemedButton = ({style, ...props}) => {
    const { themeColor } = useSelector((state)=>state.general);
    const theme = THEMES[themeColor];
  return (
    <Pressable style={[{backgroundColor:theme.buttonColor,borderColor:theme.borderColor,padding:10, borderRadius:10},style]} {...props} />
  )
}

export default ThemedButton