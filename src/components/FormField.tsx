import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
} from 'react-native';

type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

export default function FormField({
  label,
  error,
  ...inputProps
}: FormFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        {...inputProps}
        style={[
          styles.input,
          inputProps.multiline && styles.multiline,
          error && styles.inputError,
        ]}
        placeholderTextColor="#9AA89B"
      />

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: "#344b38",
        marginBottom: 7,
    },
    input: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: "#d8e3db",
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 14,
        color: '#344b38'
    },
    multiline: {
        minHeight: 90,
        textAlignVertical: 'top',
    },
    inputError: {
        borderColor: '#dc6262',
    },
    errorText: {
        color: '#dc6262',
        fontSize: 12,
        marginTop: 5,
    },
});