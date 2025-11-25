import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Searchbar, FAB, useTheme, Menu, Button, Chip } from 'react-native-paper';
import { router } from 'expo-router';
import { useEquipmentList } from '@hooks/useEquipment';
import { EquipmentListItem, Loading, ErrorState, EmptyState } from '@components';
import { Equipment, EquipmentFilters } from '@types';
import { EQUIPMENT_TYPES, EQUIPMENT_STATUSES } from '@constants';

export default function EquipmentListScreen() {
  const theme = useTheme();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<EquipmentFilters>({});
  const [typeMenuVisible, setTypeMenuVisible] = useState(false);
  const [statusMenuVisible, setStatusMenuVisible] = useState(false);

  const { data, isLoading, isError, refetch } = useEquipmentList(page, 10, {
    ...filters,
    search: search || undefined,
  });

  const handleEquipmentPress = (equipment: Equipment) => {
    router.push(`/equipment/detail?id=${equipment.id}`);
  };

  const handleEdit = (equipment: Equipment) => {
    router.push(`/equipment/edit?id=${equipment.id}`);
  };

  const renderItem = ({ item }: { item: Equipment }) => (
    <EquipmentListItem
      equipment={item}
      onPress={handleEquipmentPress}
      onEdit={handleEdit}
    />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Searchbar
        placeholder="Search equipment..."
        onChangeText={setSearch}
        value={search}
        style={styles.searchBar}
      />
      
      <View style={styles.filters}>
        <Menu
          visible={typeMenuVisible}
          onDismiss={() => setTypeMenuVisible(false)}
          anchor={
            <Button
              mode="outlined"
              onPress={() => setTypeMenuVisible(true)}
              icon="filter"
              style={styles.filterButton}
            >
              {filters.type || 'Type'}
            </Button>
          }
        >
          <Menu.Item
            onPress={() => {
              setFilters({ ...filters, type: undefined });
              setTypeMenuVisible(false);
            }}
            title="All Types"
          />
          {EQUIPMENT_TYPES.map((type) => (
            <Menu.Item
              key={type.value}
              onPress={() => {
                setFilters({ ...filters, type: type.value as any });
                setTypeMenuVisible(false);
              }}
              title={type.label}
            />
          ))}
        </Menu>

        <Menu
          visible={statusMenuVisible}
          onDismiss={() => setStatusMenuVisible(false)}
          anchor={
            <Button
              mode="outlined"
              onPress={() => setStatusMenuVisible(true)}
              icon="filter"
              style={styles.filterButton}
            >
              {filters.status || 'Status'}
            </Button>
          }
        >
          <Menu.Item
            onPress={() => {
              setFilters({ ...filters, status: undefined });
              setStatusMenuVisible(false);
            }}
            title="All Statuses"
          />
          {EQUIPMENT_STATUSES.map((status) => (
            <Menu.Item
              key={status.value}
              onPress={() => {
                setFilters({ ...filters, status: status.value as any });
                setStatusMenuVisible(false);
              }}
              title={status.label}
            />
          ))}
        </Menu>
      </View>

      {(filters.type || filters.status) && (
        <View style={styles.activeFilters}>
          {filters.type && (
            <Chip
              onClose={() => setFilters({ ...filters, type: undefined })}
              style={styles.filterChip}
            >
              Type: {filters.type}
            </Chip>
          )}
          {filters.status && (
            <Chip
              onClose={() => setFilters({ ...filters, status: undefined })}
              style={styles.filterChip}
            >
              Status: {filters.status}
            </Chip>
          )}
        </View>
      )}
    </View>
  );

  if (isLoading && !data) {
    return <Loading message="Loading equipment..." />;
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  if (!data || data.data.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {renderHeader()}
        <EmptyState
          title="No Equipment Found"
          message="Start by adding your first equipment"
          actionLabel="Add Equipment"
          onAction={() => router.push('/equipment/create')}
        />
        <FAB
          icon="plus"
          style={[styles.fab, { backgroundColor: theme.colors.primary }]}
          onPress={() => router.push('/equipment/create')}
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
        ListHeaderComponent={renderHeader}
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
        onPress={() => router.push('/equipment/create')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
  },
  searchBar: {
    marginBottom: 12,
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    flex: 1,
  },
  activeFilters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 8,
  },
  filterChip: {
    marginRight: 4,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
