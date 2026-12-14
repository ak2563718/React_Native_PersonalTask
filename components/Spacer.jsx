import { View } from 'react-native';

export default function Spacer({ height = 10, width = "100%" }) {
  return (
    <View
      style={{
        height,
        width,
      }}
    />
  );
}