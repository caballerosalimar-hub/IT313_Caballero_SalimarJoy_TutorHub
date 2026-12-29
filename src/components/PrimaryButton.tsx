import React from 'react'
import {
    Pressable,
    Text,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';

type PrimaryButtonProps = {
    title: string;
    onPress: () => void;
    loading?: boolean;
    disabled?: boolean;
};

export default function PrimaryButton({
    title,
    onPress,
    loading = false,
    disabled = false,
}: PrimaryButtonProps) {
    const isDisabled = disabled || loading;

    return(
        <Pressable
        onPress={onPress}
        disabled={isDisabled}
        style={({ pressed }) => [
            styles.button,
            pressed && styles.pressed,
            isDisabled && styles.disabled,
        ]}
    >
        {loading ? (
            <ActivityIndicator color="#ffffff" />
        ) : (
            <Text style={styles.buttonText}>
                {title}
            </Text>
        )}
    </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#708b72',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 48,
    },
    pressed: {
        opacity: 0.8,
    },
    disabled: {
        backgroundColor: '#aab9aa',
        opacity: 0.7,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
});