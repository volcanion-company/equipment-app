import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text, useTheme, Chip } from 'react-native-paper';
import { useAssignments } from '@hooks/useAssignment';
import { Loading, ErrorState, EmptyState, Card, InfoRow } from '@components';
import { Assignment } from '@types';
import { formatDate } from '@utils/formatters';
import { AssignmentChip } from '@components/StatusChip';
import { router } from 'expo-router';

export default function AssignmentListScreen() {
  const theme = useTheme();
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, refetch } = useAssignments(page, 10);

  const handleAssignmentPress = (assignment: Assignment) => {
    router.push(`/assignment/detail?id=${assignment.id}`);
  };

  const renderItem = ({ item }: { item: Assignment }) => (
    <Card onPress={() => handleAssignmentPress(item)}>
      <View style={styles.itemHeader}>
        <Text variant="titleMedium">{item.equipmentName || 'Equipment'}</Text>
        <AssignmentChip status={item.status} />
      </View>
      <InfoRow label="Code" value={item.equipmentCode || 'N/A'} />
      <InfoRow label="Assigned To" value={item.assignedToName || item.assignedTo} />
      <InfoRow label="Assigned Date" value={formatDate(item.assignedDate)} />
      {item.returnDate && (
        <InfoRow label="Return Date" value={formatDate(item.returnDate)} />
      )}
      {item.notes && (
        <Text variant="bodySmall" style={{ marginTop: 8 }}>
          {item.notes}
        </Text>
      )}
    </Card>
  );

  if (isLoading && !data) {
    return <Loading message="Loading assignments..." />;
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  if (!data || data.data.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <EmptyState
          title="No Assignments"
          message="No equipment assignments found"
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
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
});
