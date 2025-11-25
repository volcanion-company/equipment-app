import React from 'react';
import { ScrollView, StyleSheet, View, Dimensions } from 'react-native';
import { Text, Card, useTheme, IconButton } from 'react-native-paper';
import { router } from 'expo-router';
import { useDashboardStats } from '@hooks/useDashboard';
import { Loading, ErrorState } from '@components';
import { VictoryPie, VictoryLegend } from 'victory-native';
import { STATUS_COLORS } from '@constants/theme';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const theme = useTheme();
  const { data, isLoading, isError, refetch } = useDashboardStats();

  if (isLoading) {
    return <Loading message="Loading dashboard..." />;
  }

  if (isError || !data) {
    return <ErrorState onRetry={refetch} />;
  }

  const { stats, equipmentByStatus } = data;

  // Prepare chart data
  const chartData = equipmentByStatus.map((item) => ({
    x: item.status,
    y: item.count,
    color: STATUS_COLORS[item.status as keyof typeof STATUS_COLORS] || '#9E9E9E',
  }));

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text variant="headlineMedium" style={[styles.header, { color: theme.colors.onSurface }]}>
        Dashboard
      </Text>

      {/* Statistics Cards */}
      <View style={styles.statsGrid}>
        <Card style={[styles.statCard, { backgroundColor: '#2196F3' }]}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.statValue}>
              {stats.totalEquipment}
            </Text>
            <Text variant="bodyMedium" style={styles.statLabel}>
              Total Equipment
            </Text>
          </Card.Content>
        </Card>

        <Card style={[styles.statCard, { backgroundColor: '#4CAF50' }]}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.statValue}>
              {stats.inUse}
            </Text>
            <Text variant="bodyMedium" style={styles.statLabel}>
              In Use
            </Text>
          </Card.Content>
        </Card>

        <Card style={[styles.statCard, { backgroundColor: '#FFC107' }]}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.statValue}>
              {stats.underMaintenance}
            </Text>
            <Text variant="bodyMedium" style={styles.statLabel}>
              Under Maintenance
            </Text>
          </Card.Content>
        </Card>

        <Card style={[styles.statCard, { backgroundColor: '#F44336' }]}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.statValue}>
              {stats.broken}
            </Text>
            <Text variant="bodyMedium" style={styles.statLabel}>
              Broken
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Equipment Status Chart */}
      <Card style={styles.chartCard}>
        <Card.Title title="Equipment by Status" />
        <Card.Content>
          <View style={styles.chartContainer}>
            <VictoryPie
              data={chartData}
              width={width - 64}
              height={250}
              colorScale={chartData.map((d) => d.color)}
              style={{
                labels: { fill: theme.colors.onSurface, fontSize: 12 },
              }}
              labelRadius={({ innerRadius }) => (innerRadius as number) + 30}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Quick Actions */}
      <Card style={styles.actionsCard}>
        <Card.Title title="Quick Actions" />
        <Card.Content>
          <View style={styles.actionsGrid}>
            <View style={styles.actionButton}>
              <IconButton
                icon="qrcode-scan"
                size={32}
                mode="contained"
                containerColor={theme.colors.primaryContainer}
                onPress={() => router.push('/(tabs)/scan')}
              />
              <Text variant="bodySmall">Scan QR</Text>
            </View>

            <View style={styles.actionButton}>
              <IconButton
                icon="plus-circle"
                size={32}
                mode="contained"
                containerColor={theme.colors.primaryContainer}
                onPress={() => router.push('/equipment/create')}
              />
              <Text variant="bodySmall">Add Equipment</Text>
            </View>

            <View style={styles.actionButton}>
              <IconButton
                icon="clipboard-check"
                size={32}
                mode="contained"
                containerColor={theme.colors.primaryContainer}
                onPress={() => router.push('/(tabs)/inventory')}
              />
              <Text variant="bodySmall">Inventory</Text>
            </View>

            <View style={styles.actionButton}>
              <IconButton
                icon="wrench"
                size={32}
                mode="contained"
                containerColor={theme.colors.primaryContainer}
                onPress={() => router.push('/maintenance/list')}
              />
              <Text variant="bodySmall">Maintenance</Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  header: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    width: '48%',
    marginBottom: 12,
  },
  statValue: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: '#FFFFFF',
  },
  chartCard: {
    marginBottom: 16,
  },
  chartContainer: {
    alignItems: 'center',
  },
  actionsCard: {
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    marginVertical: 8,
    width: '25%',
  },
});
