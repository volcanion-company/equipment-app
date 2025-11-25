import React from 'react';
import { ScrollView, StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, useTheme, SegmentedButtons, Text } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useCreateEquipment } from '@hooks/useEquipment';
import { equipmentSchema } from '@utils/validationSchemas';
import { EquipmentFormData } from '@types';
import { EQUIPMENT_TYPES, EQUIPMENT_STATUSES } from '@constants';

export default function CreateEquipmentScreen() {
  const theme = useTheme();
  const { mutate: createEquipment, isPending } = useCreateEquipment();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EquipmentFormData>({
    resolver: zodResolver(equipmentSchema),
    defaultValues: {
      code: '',
      name: '',
      type: 'Computer',
      status: 'New',
      specification: '',
      price: 0,
      description: '',
    },
  });

  const onSubmit = (data: EquipmentFormData) => {
    createEquipment(data, {
      onSuccess: () => {
        router.back();
      },
    });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.content}
      >
        <Text variant="headlineSmall" style={styles.title}>
          Add New Equipment
        </Text>

        <Controller
          control={control}
          name="code"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Equipment Code *"
              mode="outlined"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={!!errors.code}
              style={styles.input}
            />
          )}
        />
        {errors.code && (
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            {errors.code.message}
          </Text>
        )}

        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Equipment Name *"
              mode="outlined"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={!!errors.name}
              style={styles.input}
            />
          )}
        />
        {errors.name && (
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            {errors.name.message}
          </Text>
        )}

        <Text variant="labelLarge" style={styles.label}>
          Equipment Type *
        </Text>
        <Controller
          control={control}
          name="type"
          render={({ field: { onChange, value } }) => (
            <View style={styles.segmentContainer}>
              {EQUIPMENT_TYPES.map((type) => (
                <Button
                  key={type.value}
                  mode={value === type.value ? 'contained' : 'outlined'}
                  onPress={() => onChange(type.value)}
                  style={styles.typeButton}
                >
                  {type.label}
                </Button>
              ))}
            </View>
          )}
        />

        <Text variant="labelLarge" style={styles.label}>
          Status *
        </Text>
        <Controller
          control={control}
          name="status"
          render={({ field: { onChange, value } }) => (
            <View style={styles.segmentContainer}>
              {EQUIPMENT_STATUSES.map((status) => (
                <Button
                  key={status.value}
                  mode={value === status.value ? 'contained' : 'outlined'}
                  onPress={() => onChange(status.value)}
                  style={styles.typeButton}
                  compact
                >
                  {status.label}
                </Button>
              ))}
            </View>
          )}
        />

        <Controller
          control={control}
          name="specification"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Specification"
              mode="outlined"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              multiline
              numberOfLines={3}
              style={styles.input}
            />
          )}
        />

        <Controller
          control={control}
          name="price"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Price (VND)"
              mode="outlined"
              value={value?.toString()}
              onBlur={onBlur}
              onChangeText={(text) => onChange(parseFloat(text) || 0)}
              keyboardType="numeric"
              style={styles.input}
            />
          )}
        />

        <Controller
          control={control}
          name="purchaseDate"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Purchase Date (YYYY-MM-DD)"
              mode="outlined"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              placeholder="2024-01-01"
              style={styles.input}
            />
          )}
        />

        <Controller
          control={control}
          name="warrantyExpiry"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Warranty Expiry (YYYY-MM-DD)"
              mode="outlined"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              placeholder="2025-01-01"
              style={styles.input}
            />
          )}
        />

        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Description"
              mode="outlined"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              multiline
              numberOfLines={4}
              style={styles.input}
            />
          )}
        />

        <View style={styles.actions}>
          <Button
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            loading={isPending}
            disabled={isPending}
            style={styles.button}
          >
            Create Equipment
          </Button>
          <Button
            mode="outlined"
            onPress={() => router.back()}
            disabled={isPending}
            style={styles.button}
          >
            Cancel
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  title: {
    fontWeight: 'bold',
    marginBottom: 24,
  },
  input: {
    marginBottom: 8,
  },
  label: {
    marginTop: 8,
    marginBottom: 8,
  },
  segmentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  typeButton: {
    marginBottom: 4,
  },
  errorText: {
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 12,
  },
  actions: {
    marginTop: 24,
    gap: 12,
  },
  button: {
    paddingVertical: 6,
  },
});
