import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Button, useTheme, Surface, IconButton } from 'react-native-paper';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router, useLocalSearchParams } from 'expo-router';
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
import { useAddInventoryItem } from '@hooks/useInventory';
import { Loading, InventoryChip } from '@components';
import { InventoryStatus } from '@types';

interface ScannedItem {
  equipmentId: string;
  equipmentCode: string;
  equipmentName: string;
  actualStatus: string;
  matchStatus: InventoryStatus;
}

export default function InventoryScanScreen() {
  const theme = useTheme();
  const { checkId } = useLocalSearchParams<{ checkId: string }>();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scannedItems, setScannedItems] = useState<ScannedItem[]>([]);
  const [currentEquipmentId, setCurrentEquipmentId] = useState<string | null>(null);

  const { data: equipment, isLoading } = useEquipment(currentEquipmentId || '');
  const { mutate: addItem } = useAddInventoryItem();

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

  useEffect(() => {
    if (equipment && currentEquipmentId) {
      // Determine match status
      const matchStatus: InventoryStatus = 'Match'; // Simplified - you can add logic here

      const item: ScannedItem = {
        equipmentId: equipment.id,
        equipmentCode: equipment.code,
        equipmentName: equipment.name,
        actualStatus: equipment.status,
        matchStatus,
      };

      setScannedItems((prev) => [...prev, item]);

      // Add to inventory check
      if (checkId) {
        addItem({
          checkId,
          data: {
            equipmentId: equipment.id,
            actualStatus: equipment.status,
            matchStatus,
          },
        });
      }

      setScanned(false);
      setCurrentEquipmentId(null);
    }
  }, [equipment]);

  const animatedBorderStyle = useAnimatedStyle(() => ({
    opacity: borderOpacity.value,
  }));

  if (!permission) {
    return <Loading message="Requesting camera permission..." />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text variant="titleLarge" style={styles.centerText}>
          Camera permission required
        </Text>
        <Button mode="contained" onPress={requestPermission} style={styles.button}>
          Grant Permission
        </Button>
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;

    setScanned(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCurrentEquipmentId(data);
  };

  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          facing="back"
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
        />

        <View style={styles.overlay}>
          <View style={styles.header}>
            <Text variant="titleLarge" style={styles.headerText}>
              Scan Equipment QR Code
            </Text>
            <Text variant="bodyMedium" style={styles.headerSubtext}>
              Items scanned: {scannedItems.length}
            </Text>
          </View>

          <View style={styles.scannerFrame}>
            <Animated.View style={[styles.border, animatedBorderStyle]}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
            </Animated.View>
          </View>
        </View>
      </View>

      {/* Scanned Items List */}
      <Surface style={styles.listContainer}>
        <View style={styles.listHeader}>
          <Text variant="titleMedium">Scanned Items</Text>
          <Button
            mode="contained"
            onPress={() => router.back()}
            disabled={scannedItems.length === 0}
          >
            Complete ({scannedItems.length})
          </Button>
        </View>

        <FlatList
          data={scannedItems}
          keyExtractor={(item, index) => `${item.equipmentId}-${index}`}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <View>
                <Text variant="titleSmall">{item.equipmentName}</Text>
                <Text variant="bodySmall">{item.equipmentCode}</Text>
              </View>
              <InventoryChip status={item.matchStatus} />
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No items scanned yet</Text>
          }
        />
      </Surface>

      {isLoading && (
        <Surface style={styles.loadingOverlay}>
          <Loading message="Processing..." />
        </Surface>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cameraContainer: {
    flex: 2,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingTop: 50,
  },
  headerText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerSubtext: {
    color: '#FFFFFF',
    marginTop: 8,
  },
  scannerFrame: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  border: {
    width: 250,
    height: 250,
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
  listContainer: {
    flex: 1,
    padding: 16,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
    color: '#9E9E9E',
  },
  centerText: {
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    marginTop: 16,
  },
  loadingOverlay: {
    position: 'absolute',
    top: '40%',
    alignSelf: 'center',
    padding: 24,
    borderRadius: 12,
  },
});
