import React from 'react';
import { StyleSheet, Switch, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useAuth } from '../../context/AuthContext';
import { useThemeStore } from '../../store/themeStore';
import { Link } from 'expo-router';
import Colors from '../../constants/Colors';
import { useColorScheme } from '../../components/useColorScheme';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function ProfileScreen() {
    const { user, signOut } = useAuth();
    const { isDarkMode, toggleTheme } = useThemeStore();
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    return (
        <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { backgroundColor: colors.cardBackground }]}>
                <View style={[styles.avatar, { backgroundColor: colors.tint }]}>
                    <Text style={styles.avatarText}>{user?.name?.[0] || 'U'}</Text>
                </View>
                <Text style={[styles.name, { color: colors.text }]}>{user?.name || 'User'}</Text>
                <Text style={[styles.email, { color: colors.tabIconDefault }]}>{user?.email || 'email@example.com'}</Text>
            </View>

            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.tabIconDefault }]}>PREFERENCES</Text>

                <View style={[styles.row, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                    <View style={styles.rowLeft}>
                        <View style={[styles.iconContainer, { backgroundColor: isDarkMode ? '#374151' : '#E0E7FF' }]}>
                            <FontAwesome name="moon-o" size={20} color={colors.tint} />
                        </View>
                        <Text style={[styles.rowText, { color: colors.text }]}>Dark Mode</Text>
                    </View>
                    <Switch
                        value={isDarkMode}
                        onValueChange={toggleTheme}
                        trackColor={{ false: '#767577', true: colors.tint }}
                    />
                </View>

                <Link href="/form-example" asChild>
                    <TouchableOpacity style={[styles.row, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                        <View style={styles.rowLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: isDarkMode ? '#374151' : '#E0E7FF' }]}>
                                <FontAwesome name="wpforms" size={20} color={colors.tint} />
                            </View>
                            <Text style={[styles.rowText, { color: colors.text }]}>Form Example</Text>
                        </View>
                        <FontAwesome name="angle-right" size={20} color={colors.tabIconDefault} />
                    </TouchableOpacity>
                </Link>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
                <Text style={styles.logoutText}>Sign Out</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        alignItems: 'center',
        paddingVertical: 40,
        marginBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    avatarText: {
        color: '#fff',
        fontSize: 40,
        fontWeight: 'bold',
    },
    name: {
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 4,
    },
    email: {
        fontSize: 16,
    },
    section: {
        marginBottom: 30,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 12,
        letterSpacing: 1,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
    },
    rowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    rowText: {
        fontSize: 16,
        fontWeight: '600',
    },
    logoutButton: {
        marginHorizontal: 20,
        backgroundColor: '#FEE2E2',
        padding: 18,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 40,
    },
    logoutText: {
        color: '#EF4444',
        fontWeight: '700',
        fontSize: 16,
    },
});
