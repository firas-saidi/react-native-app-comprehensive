import React from 'react';
import { View, Text, TextInput, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import Colors from '../../constants/Colors';
import { useColorScheme } from '../../components/useColorScheme';
import Button from '../../components/Button';

const signupSchema = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
    email: z.string().email({ message: 'Invalid email address' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type FormData = z.infer<typeof signupSchema>;

export default function SignupScreen() {
    const { signUp, isLoading } = useAuth();
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(signupSchema),
    });

    const onSubmit = async (data: FormData) => {
        try {
            await signUp(data.email, data.name);
        } catch (error) {
            Alert.alert('Error', 'Failed to sign up');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={[styles.title, { color: colors.text }]}>Create Account</Text>
                    <Text style={[styles.subtitle, { color: colors.tabIconDefault }]}>
                        Join us today
                    </Text>
                </View>

                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Full Name</Text>
                        <Controller
                            control={control}
                            name="name"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[
                                        styles.input,
                                        {
                                            backgroundColor: colors.cardBackground,
                                            borderColor: errors.name ? colors.error : colors.border,
                                            color: colors.text
                                        }
                                    ]}
                                    placeholder="John Doe"
                                    placeholderTextColor={colors.tabIconDefault}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.name && <Text style={[styles.error, { color: colors.error }]}>{errors.name.message}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
                        <Controller
                            control={control}
                            name="email"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[
                                        styles.input,
                                        {
                                            backgroundColor: colors.cardBackground,
                                            borderColor: errors.email ? colors.error : colors.border,
                                            color: colors.text
                                        }
                                    ]}
                                    placeholder="name@example.com"
                                    placeholderTextColor={colors.tabIconDefault}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    autoCapitalize="none"
                                    keyboardType="email-address"
                                />
                            )}
                        />
                        {errors.email && <Text style={[styles.error, { color: colors.error }]}>{errors.email.message}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Password</Text>
                        <Controller
                            control={control}
                            name="password"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[
                                        styles.input,
                                        {
                                            backgroundColor: colors.cardBackground,
                                            borderColor: errors.password ? colors.error : colors.border,
                                            color: colors.text
                                        }
                                    ]}
                                    placeholder="••••••••"
                                    placeholderTextColor={colors.tabIconDefault}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    secureTextEntry
                                />
                            )}
                        />
                        {errors.password && <Text style={[styles.error, { color: colors.error }]}>{errors.password.message}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Confirm Password</Text>
                        <Controller
                            control={control}
                            name="confirmPassword"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[
                                        styles.input,
                                        {
                                            backgroundColor: colors.cardBackground,
                                            borderColor: errors.confirmPassword ? colors.error : colors.border,
                                            color: colors.text
                                        }
                                    ]}
                                    placeholder="••••••••"
                                    placeholderTextColor={colors.tabIconDefault}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    secureTextEntry
                                />
                            )}
                        />
                        {errors.confirmPassword && <Text style={[styles.error, { color: colors.error }]}>{errors.confirmPassword.message}</Text>}
                    </View>

                    <Button
                        title="Sign Up"
                        onPress={handleSubmit(onSubmit)}
                        isLoading={isLoading}
                        style={styles.button}
                    />

                    <View style={styles.footer}>
                        <Text style={{ color: colors.tabIconDefault }}>Already have an account? </Text>
                        <Link href="/(auth)/login" asChild>
                            <Text style={[styles.link, { color: colors.tint }]}>Sign In</Text>
                        </Link>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
    },
    header: {
        marginBottom: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
    },
    form: {
        width: '100%',
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        borderWidth: 1,
        padding: 16,
        borderRadius: 12,
        fontSize: 16,
    },
    error: {
        fontSize: 12,
        marginTop: 6,
        marginLeft: 4,
    },
    button: {
        marginTop: 10,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 24,
    },
    link: {
        fontWeight: '700',
    },
});
