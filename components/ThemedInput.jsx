import { TextInput } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux'
import { THEMES } from '../constant/Colors';

const ThemedInput = ({style,placeholder,...props}) => {
    const { themeColor } = useSelector((state)=>state.general);
    const theme = THEMES[themeColor];
  return (
    <TextInput style={[{backgroundColor:theme.inputBackground,color:theme.text,borderColor:theme.borderColor},style]} placeholderTextColor={theme.title} placeholder={placeholder} {...props} />
  )
}

export default ThemedInput

