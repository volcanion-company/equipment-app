import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { Card as PaperCard, Text, useTheme } from 'react-native-paper';

interface CardProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  onPress?: () => void;
  style?: any;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  title, 
  subtitle, 
  onPress,
  style 
}) => {
  const theme = useTheme();

  return (
    <PaperCard 
      style={[styles.card, style]} 
      onPress={onPress}
      mode="elevated"
    >
      {(title || subtitle) && (
        <PaperCard.Title 
          title={title} 
          subtitle={subtitle}
          titleStyle={{ fontWeight: 'bold' }}
        />
      )}
      <PaperCard.Content>
        {children}
      </PaperCard.Content>
    </PaperCard>
  );
};

interface InfoRowProps {
  label: string;
  value: string | ReactNode;
}

export const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => {
  const theme = useTheme();

  return (
    <View style={styles.infoRow}>
      <Text style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
        {label}:
      </Text>
      {typeof value === 'string' ? (
        <Text style={[styles.value, { color: theme.colors.onSurface }]}>
          {value}
        </Text>
      ) : (
        value
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  value: {
    fontSize: 14,
    flex: 2,
    textAlign: 'right',
  },
});
