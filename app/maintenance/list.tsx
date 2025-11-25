import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text, FAB, useTheme, Chip } from 'react-native-paper';
import { router } from 'expo-router';
import { useMaintenanceRequests } from '@hooks/useMaintenance';
import { Loading, ErrorState, EmptyState, Card } from '@components';
import { MaintenanceRequest } from '@types';
import { formatDate, formatCurrency } from '@utils/formatters';
import { PriorityChip, MaintenanceChip } from '@components/StatusChip';

export default function MaintenanceListScreen() {
  const theme = useTheme();
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, refetch } = useMaintenanceRequests(page, 10);

  const handleRequestPress = (request: MaintenanceRequest) => {
    router.push(`/maintenance/detail?id=${request.id}`);
  };

  const renderItem = ({ item }: { item: MaintenanceRequest }) => (
    <Card onPress={() => handleRequestPress(item)}>
      <View style={styles.itemContent}>
        <View style={styles.itemHeader}>
          <Text variant="titleMedium" numberOfLines={1}>
            {item.title}
          </Text>
          <View style={styles.chips}>
            <PriorityChip priority={item.priority} />
            <MaintenanceChip status={item.status} />
          </View>
        </View>
        
        <Text variant="bodyMedium" numberOfLines={2} style={{ marginTop: 4 }}>
          {item.description}
        </Text>

        <View style={styles.itemFooter}>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Equipment: {item.equipmentCode}
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {formatDate(item.requestedDate)}
          </Text>
        </View>

        {item.estimatedCost && (
          <Text variant="bodySmall" style={{ marginTop: 4 }}>
            Estimated: {formatCurrency(item.estimatedCost)}
          </Text>
        )}
      </View>
    </Card>
  );

  if (isLoading && !data) {
    return <Loading message="Loading maintenance requests..." />;
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  if (!data || data.data.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <EmptyState
          title="No Maintenance Requests"
          message="Create a new maintenance request"
          actionLabel="New Request"
          onAction={() => router.push('/maintenance/create')}
        />
        <FAB
          icon="plus"
          style={[styles.fab, { backgroundColor: theme.colors.primary }]}
          onPress={() => router.push('/maintenance/create')}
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
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => router.push('/maintenance/create')}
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
    gap: 4,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  chips: {
    flexDirection: 'row',
    gap: 4,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
