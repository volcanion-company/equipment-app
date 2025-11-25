import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useWarehouses } from '@hooks/useWarehouse';
import { Loading, ErrorState, EmptyState, Card, InfoRow } from '@components';
import { Warehouse } from '@types';
import { router } from 'expo-router';

export default function WarehouseListScreen() {
  const theme = useTheme();
  const { data: warehouses, isLoading, isError, refetch } = useWarehouses();

  const handleWarehousePress = (warehouse: Warehouse) => {
    router.push(`/warehouse/transactions?id=${warehouse.id}`);
  };

  const renderItem = ({ item }: { item: Warehouse }) => (
    <Card onPress={() => handleWarehousePress(item)}>
      <Text variant="titleMedium" style={styles.title}>
        {item.name}
      </Text>
      <InfoRow label="Location" value={item.location} />
      {item.capacity && (
        <InfoRow
          label="Capacity"
          value={`${item.currentStock || 0} / ${item.capacity}`}
        />
      )}
    </Card>
  );

  if (isLoading) {
    return <Loading message="Loading warehouses..." />;
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  if (!warehouses || warehouses.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <EmptyState
          title="No Warehouses"
          message="No warehouses found in the system"
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={warehouses}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        onRefresh={refetch}
        refreshing={isLoading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
});
