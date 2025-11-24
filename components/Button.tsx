import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import Colors from '../constants/Colors';
import { useColorScheme } from './useColorScheme';

type ButtonProps = {
    onPress: () => void;
    title: string;
    variant?: 'primary' | 'secondary' | 'outline';
    isLoading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
};

export default function Button({
    onPress,
    title,
    variant = 'primary',
    isLoading = false,
    disabled = false,
    style,
    textStyle,
}: ButtonProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const getBackgroundColor = () => {
        if (disabled) return colors.border;
        if (variant === 'primary') return colors.tint;
        if (variant === 'secondary') return colors.cardBackground;
        return 'transparent';
    };

    const getTextColor = () => {
        if (disabled) return colors.tabIconDefault;
        if (variant === 'primary') return '#FFFFFF';
        if (variant === 'secondary') return colors.text;
        return colors.tint;
    };

    const getBorderColor = () => {
        if (variant === 'outline') return colors.tint;
        if (variant === 'secondary') return colors.border;
        return 'transparent';
    };

    return (
        <TouchableOpacity
            style={[
                styles.button,
                {
                    backgroundColor: getBackgroundColor(),
                    borderColor: getBorderColor(),
                    borderWidth: variant === 'outline' || variant === 'secondary' ? 1 : 0,
                },
                style,
            ]}
            onPress={onPress}
            disabled={disabled || isLoading}
            activeOpacity={0.7}
        >
            {isLoading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <Text style={[styles.text, { color: getTextColor() }, textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
});
