import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Avatar, Switch, Divider, Button, useTheme, Text } from 'react-native-paper';
import { router } from 'expo-router';
import { useAppSelector, useAppDispatch } from '@store/hooks';
import { useLogout } from '@hooks/useAuth';
import { toggleTheme } from '@store/slices/themeSlice';

export default function ProfileScreen() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { userInfo } = useAppSelector((state) => state.auth);
  const isDark = useAppSelector((state) => state.theme.isDark);
  const { mutate: logout, isPending } = useLogout();

  const handleLogout = () => {
    logout();
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* User Info */}
      <View style={styles.userInfo}>
        <Avatar.Text
          size={80}
          label={userInfo?.fullName?.substring(0, 2).toUpperCase() || 'U'}
          style={styles.avatar}
        />
        <Text variant="headlineSmall" style={styles.name}>
          {userInfo?.fullName || 'User'}
        </Text>
        <Text variant="bodyMedium" style={styles.email}>
          {userInfo?.email || 'user@example.com'}
        </Text>
        <Text variant="labelLarge" style={styles.role}>
          {userInfo?.role || 'Staff'}
        </Text>
      </View>

      <Divider style={styles.divider} />

      {/* Settings */}
      <List.Section>
        <List.Subheader>Settings</List.Subheader>
        
        <List.Item
          title="Dark Mode"
          description="Toggle dark/light theme"
          left={(props) => <List.Icon {...props} icon="theme-light-dark" />}
          right={() => (
            <Switch value={isDark} onValueChange={handleToggleTheme} />
          )}
        />

        <List.Item
          title="Notifications"
          description="Manage notification preferences"
          left={(props) => <List.Icon {...props} icon="bell" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => {}}
        />

        <List.Item
          title="Language"
          description="English"
          left={(props) => <List.Icon {...props} icon="translate" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => {}}
        />
      </List.Section>

      <Divider style={styles.divider} />

      {/* Quick Access */}
      <List.Section>
        <List.Subheader>Quick Access</List.Subheader>
        
        <List.Item
          title="My Assignments"
          left={(props) => <List.Icon {...props} icon="account-arrow-right" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => router.push('/assignment/my')}
        />

        <List.Item
          title="Equipment List"
          left={(props) => <List.Icon {...props} icon="devices" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => router.push('/(tabs)/equipment')}
        />

        <List.Item
          title="Warehouse"
          left={(props) => <List.Icon {...props} icon="warehouse" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => router.push('/warehouse/list')}
        />

        <List.Item
          title="Maintenance"
          left={(props) => <List.Icon {...props} icon="wrench" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => router.push('/maintenance/list')}
        />
      </List.Section>

      <Divider style={styles.divider} />

      {/* About */}
      <List.Section>
        <List.Subheader>About</List.Subheader>
        
        <List.Item
          title="Version"
          description="1.0.0"
          left={(props) => <List.Icon {...props} icon="information" />}
        />

        <List.Item
          title="Help & Support"
          left={(props) => <List.Icon {...props} icon="help-circle" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => {}}
        />
      </List.Section>

      {/* Logout Button */}
      <Button
        mode="contained"
        icon="logout"
        onPress={handleLogout}
        loading={isPending}
        disabled={isPending}
        style={styles.logoutButton}
        buttonColor={theme.colors.error}
      >
        Logout
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 32,
  },
  userInfo: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  avatar: {
    marginBottom: 16,
  },
  name: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    marginBottom: 8,
  },
  role: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 16,
  },
  divider: {
    marginVertical: 8,
  },
  logoutButton: {
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 6,
  },
});
