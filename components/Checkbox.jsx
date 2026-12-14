import { useState } from 'react';
import { Pressable, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Checkbox = () => {
  const [checked, setChecked] = useState(false);

  return (
    <Pressable
      onPress={() => setChecked(prev => !prev)}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <View
        style={{
          width: 24,
          height: 24,
          borderWidth: 2,
          borderColor: checked ? '#8B5CF6' : '#94A3B8',
          backgroundColor: checked ? '#8B5CF6' : 'transparent',
          borderRadius: 6,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked && (
          <Ionicons name="checkmark" size={17} color="#FFFFFF" />
        )}
      </View>

      <Text style={{ color: '#35204F' }}>
        Complete your task
      </Text>
    </Pressable>
  );
};

export default Checkbox;