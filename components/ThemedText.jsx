import {  Text } from 'react-native'
import { THEMES } from '../constant/Colors';
import { useSelector } from 'react-redux';

const ThemedText = ({style, title=false, button=false ,...props}) => {
    const { themeColor } = useSelector((state)=>state.general);
    const theme = THEMES[themeColor];
  return (
      <Text style={[{color: title ? theme.title : theme.text},{color:button ? theme.buttonText :theme.text}, style]} {...props} />
  )
}

export default ThemedText