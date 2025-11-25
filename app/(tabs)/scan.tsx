import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions, Platform } from 'react-native';
import { Text, IconButton, useTheme, Surface } from 'react-native-paper';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useEquipment } from '@hooks/useEquipment';
import { Loading } from '@components';

const { width } = Dimensions.get('window');
const FRAME_SIZE = width * 0.7;

export default function ScanScreen() {
  const theme = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
  const [equipmentId, setEquipmentId] = useState<string | null>(null);

  // Animated border for scanner frame
  const borderOpacity = useSharedValue(0.3);

  useEffect(() => {
    borderOpacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.3, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const animatedBorderStyle = useAnimatedStyle(() => {
    return {
      opacity: borderOpacity.value,
    };
  });

  const { data: equipment, isLoading, isError } = useEquipment(equipmentId || '');

  useEffect(() => {
    if (equipment && equipmentId) {
      // Navigate to equipment detail
      router.push(`/equipment/detail?id=${equipmentId}`);
      setScanned(false);
      setEquipmentId(null);
    }
  }, [equipment, equipmentId]);

  if (!permission) {
    return <Loading message="Requesting camera permission..." />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text variant="titleLarge" style={styles.permissionText}>
          Camera permission required
        </Text>
        <Text variant="bodyMedium" style={styles.permissionSubtext}>
          We need your permission to use the camera for QR code scanning
        </Text>
        <IconButton
          icon="camera"
          mode="contained"
          size={48}
          onPress={requestPermission}
          style={styles.permissionButton}
        />
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;

    setScanned(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Extract equipment ID from QR code data
    // Assuming QR code contains equipment ID directly or in a specific format
    const id = data; // Modify this based on your QR code format
    setEquipmentId(id);
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
        enableTorch={torchOn}
      />

      {/* Overlay */}
      <View style={styles.overlay}>
        {/* Top Section */}
        <View style={styles.topSection}>
          <Text variant="headlineSmall" style={styles.title}>
            Scan QR Code
          </Text>
          <Text variant="bodyMedium" style={styles.subtitle}>
            Position the QR code within the frame
          </Text>
        </View>

        {/* Scanner Frame */}
        <View style={styles.scannerContainer}>
          <Animated.View style={[styles.scannerFrame, animatedBorderStyle]}>
            {/* Corner borders */}
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </Animated.View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <IconButton
            icon={torchOn ? 'flashlight' : 'flashlight-off'}
            mode="contained"
            size={32}
            iconColor="#FFFFFF"
            containerColor="rgba(0,0,0,0.6)"
            onPress={() => setTorchOn(!torchOn)}
          />
          
          {scanned && isLoading && (
            <Surface style={styles.loadingOverlay}>
              <Loading message="Loading equipment..." />
            </Surface>
          )}

          {scanned && isError && (
            <Surface style={styles.errorOverlay}>
              <Text variant="titleMedium" style={styles.errorText}>
                Equipment not found
              </Text>
              <IconButton
                icon="refresh"
                mode="contained"
                onPress={() => setScanned(false)}
              />
            </Surface>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  topSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
  },
  title: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#FFFFFF',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  scannerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scannerFrame: {
    width: FRAME_SIZE,
    height: FRAME_SIZE,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: '#00E676',
    borderWidth: 4,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderBottomWidth: 0,
    borderRightWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderTopWidth: 0,
    borderRightWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderTopWidth: 0,
    borderLeftWidth: 0,
  },
  bottomSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingBottom: Platform.OS === 'ios' ? 50 : 20,
  },
  permissionText: {
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 32,
  },
  permissionSubtext: {
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 32,
  },
  permissionButton: {
    marginTop: 16,
  },
  loadingOverlay: {
    position: 'absolute',
    bottom: 100,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  errorOverlay: {
    position: 'absolute',
    bottom: 100,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  errorText: {
    marginBottom: 16,
  },
});
