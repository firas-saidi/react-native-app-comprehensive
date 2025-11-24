import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import Colors from '../constants/Colors';
import { useColorScheme } from './useColorScheme';

type CardProps = {
    id: number;
    title: string;
    body: string;
};

export default function Card({ id, title, body }: CardProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    return (
        <Link href={`/details/${id}`} asChild>
            <TouchableOpacity
                style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
                activeOpacity={0.7}
            >
                <View style={styles.content}>
                    <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
                        {title}
                    </Text>
                    <Text style={[styles.body, { color: colors.tabIconDefault }]} numberOfLines={2}>
                        {body}
                    </Text>
                </View>
                <View style={styles.footer}>
                    <Text style={[styles.readMore, { color: colors.tint }]}>Read more →</Text>
                </View>
            </TouchableOpacity>
        </Link>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        overflow: 'hidden',
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 8,
        letterSpacing: 0.5,
    },
    body: {
        fontSize: 15,
        lineHeight: 22,
    },
    footer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    readMore: {
        fontSize: 14,
        fontWeight: '600',
    },
});
