import React from 'react';
import { StyleSheet, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useTheme } from 'react-native-paper';

interface QRCodeDisplayProps {
  value: string;
  size?: number;
}

export const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ 
  value, 
  size = 200 
}) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <QRCode
        value={value}
        size={size}
        color={theme.dark ? '#FFFFFF' : '#000000'}
        backgroundColor={theme.colors.surface}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
});
