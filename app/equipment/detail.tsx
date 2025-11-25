import React from 'react';
import { ScrollView, StyleSheet, View, Image } from 'react-native';
import { Text, Button, useTheme, Divider } from 'react-native-paper';
import { useLocalSearchParams, router } from 'expo-router';
import { useEquipment } from '@hooks/useEquipment';
import { Card, InfoRow, StatusChip, QRCodeDisplay, Loading, ErrorState } from '@components';
import { formatDate, formatCurrency, isExpired } from '@utils/formatters';

export default function EquipmentDetailScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: equipment, isLoading, isError, refetch } = useEquipment(id);

  if (isLoading) {
    return <Loading message="Loading equipment details..." />;
  }

  if (isError || !equipment) {
    return <ErrorState onRetry={refetch} />;
  }

  const warrantyExpired = isExpired(equipment.warrantyExpiry);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* QR Code */}
      <Card>
        <QRCodeDisplay value={equipment.id} size={200} />
        <Text variant="titleMedium" style={styles.centeredText}>
          {equipment.code}
        </Text>
      </Card>

      {/* Equipment Image */}
      {equipment.image && (
        <Card>
          <Image source={{ uri: equipment.image }} style={styles.image} />
        </Card>
      )}

      {/* Basic Information */}
      <Card title="Basic Information">
        <InfoRow label="Name" value={equipment.name} />
        <InfoRow label="Code" value={equipment.code} />
        <InfoRow label="Type" value={equipment.type} />
        <InfoRow label="Status" value={<StatusChip status={equipment.status} />} />
        {equipment.specification && (
          <InfoRow label="Specification" value={equipment.specification} />
        )}
      </Card>

      {/* Purchase Information */}
      <Card title="Purchase Information">
        {equipment.purchaseDate && (
          <InfoRow label="Purchase Date" value={formatDate(equipment.purchaseDate)} />
        )}
        {equipment.price && (
          <InfoRow label="Price" value={formatCurrency(equipment.price)} />
        )}
        {equipment.warrantyExpiry && (
          <>
            <InfoRow label="Warranty Expiry" value={formatDate(equipment.warrantyExpiry)} />
            {warrantyExpired && (
              <Text style={[styles.warningText, { color: theme.colors.error }]}>
                ⚠️ Warranty Expired
              </Text>
            )}
          </>
        )}
      </Card>

      {/* Description */}
      {equipment.description && (
        <Card title="Description">
          <Text>{equipment.description}</Text>
        </Card>
      )}

      {/* Actions */}
      <View style={styles.actions}>
        <Button
          mode="contained"
          icon="pencil"
          onPress={() => router.push(`/equipment/edit?id=${equipment.id}`)}
          style={styles.actionButton}
        >
          Edit
        </Button>
        <Button
          mode="outlined"
          icon="account-arrow-right"
          onPress={() => router.push(`/assignment/create?equipmentId=${equipment.id}`)}
          style={styles.actionButton}
        >
          Assign
        </Button>
        <Button
          mode="outlined"
          icon="wrench"
          onPress={() => router.push(`/maintenance/create?equipmentId=${equipment.id}`)}
          style={styles.actionButton}
        >
          Maintenance
        </Button>
      </View>

      {/* Timestamps */}
      {equipment.createdAt && (
        <Card>
          <InfoRow label="Created At" value={formatDate(equipment.createdAt)} />
          {equipment.updatedAt && (
            <InfoRow label="Updated At" value={formatDate(equipment.updatedAt)} />
          )}
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
  },
  centeredText: {
    textAlign: 'center',
    marginTop: 8,
    fontWeight: 'bold',
  },
  warningText: {
    marginTop: 8,
    fontWeight: 'bold',
  },
  actions: {
    marginVertical: 16,
    gap: 12,
  },
  actionButton: {
    marginVertical: 4,
  },
});
