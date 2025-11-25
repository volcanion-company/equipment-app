import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text, FAB, useTheme, List, Chip } from 'react-native-paper';
import { router } from 'expo-router';
import { useInventoryChecks } from '@hooks/useInventory';
import { Loading, ErrorState, EmptyState, Card } from '@components';
import { InventoryCheck } from '@types';
import { formatDate } from '@utils/formatters';

export default function InventoryScreen() {
  const theme = useTheme();
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, refetch } = useInventoryChecks(page, 10);

  const handleCheckPress = (check: InventoryCheck) => {
    router.push(`/inventory/detail?id=${check.id}`);
  };

  const renderItem = ({ item }: { item: InventoryCheck }) => (
    <Card onPress={() => handleCheckPress(item)}>
      <View style={styles.itemContent}>
        <View style={styles.itemHeader}>
          <Text variant="titleMedium">{formatDate(item.checkDate)}</Text>
          <Chip
            mode="flat"
            style={{
              backgroundColor:
                item.status === 'Completed' ? '#4CAF50' : '#FFC107',
            }}
            textStyle={{ color: '#FFFFFF' }}
          >
            {item.status}
          </Chip>
        </View>
        {item.notes && (
          <Text variant="bodyMedium" numberOfLines={2}>
            {item.notes}
          </Text>
        )}
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
          Checked by: {item.checkedBy}
        </Text>
      </View>
    </Card>
  );

  if (isLoading && !data) {
    return <Loading message="Loading inventory checks..." />;
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  if (!data || data.data.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <EmptyState
          title="No Inventory Checks"
          message="Start a new inventory check"
          actionLabel="New Check"
          onAction={() => router.push('/inventory/create')}
        />
        <FAB
          icon="plus"
          label="New Check"
          style={[styles.fab, { backgroundColor: theme.colors.primary }]}
          onPress={() => router.push('/inventory/create')}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={data.data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        onRefresh={refetch}
        refreshing={isLoading}
        onEndReached={() => {
          if (page < data.totalPages) {
            setPage(page + 1);
          }
        }}
        onEndReachedThreshold={0.5}
      />
      <FAB
        icon="qrcode-scan"
        label="Scan & Check"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => router.push('/inventory/scan')}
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
  itemContent: {
    gap: 8,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
