import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { List, Avatar, IconButton, useTheme } from 'react-native-paper';
import { Equipment } from '@types';
import { StatusChip } from './StatusChip';
import { formatCurrency } from '@utils/formatters';

interface EquipmentListItemProps {
  equipment: Equipment;
  onPress: (equipment: Equipment) => void;
  onEdit?: (equipment: Equipment) => void;
  onDelete?: (equipment: Equipment) => void;
}

export const EquipmentListItem: React.FC<EquipmentListItemProps> = ({
  equipment,
  onPress,
  onEdit,
  onDelete,
}) => {
  const theme = useTheme();

  const getTypeIcon = (type: string): string => {
    const icons: Record<string, string> = {
      Computer: 'laptop',
      Printer: 'printer',
      Phone: 'cellphone',
      Tablet: 'tablet',
      Monitor: 'monitor',
      Keyboard: 'keyboard',
      Mouse: 'mouse',
      Other: 'devices',
    };
    return icons[type] || 'devices';
  };

  return (
    <TouchableOpacity onPress={() => onPress(equipment)}>
      <List.Item
        title={equipment.name}
        description={`${equipment.code} • ${equipment.type}`}
        left={(props) => (
          <Avatar.Icon
            {...props}
            icon={getTypeIcon(equipment.type)}
            style={{ backgroundColor: theme.colors.primaryContainer }}
          />
        )}
        right={(props) => (
          <View style={styles.rightContent}>
            <StatusChip status={equipment.status} />
            {(onEdit || onDelete) && (
              <View style={styles.actions}>
                {onEdit && (
                  <IconButton
                    icon="pencil"
                    size={20}
                    onPress={() => onEdit(equipment)}
                  />
                )}
                {onDelete && (
                  <IconButton
                    icon="delete"
                    size={20}
                    onPress={() => onDelete(equipment)}
                  />
                )}
              </View>
            )}
          </View>
        )}
        style={styles.item}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  rightContent: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 4,
  },
});
