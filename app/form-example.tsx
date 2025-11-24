import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Switch, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Stack, router } from 'expo-router';
import Colors from '../constants/Colors';
import { useColorScheme } from '../components/useColorScheme';
import Button from '../components/Button';

const formSchema = z.object({
    fullName: z.string().min(2, 'Name is too short'),
    email: z.string().email('Invalid email'),
    age: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 18, {
        message: 'Must be at least 18',
    }),
    bio: z.string().max(100, 'Bio must be less than 100 characters').optional(),
    notifications: z.boolean(),
    terms: z.boolean().refine((val) => val === true, {
        message: 'You must accept the terms',
    }),
});

type FormData = z.infer<typeof formSchema>;

export default function FormExampleScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            notifications: true,
            terms: false,
        },
    });

    const onSubmit = (data: FormData) => {
        Alert.alert('Success', JSON.stringify(data, null, 2), [
            { text: 'OK', onPress: () => router.back() }
        ]);
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <Stack.Screen options={{
                title: 'Complex Form',
                headerStyle: { backgroundColor: colors.background },
                headerTintColor: colors.text,
                headerShadowVisible: false,
            }} />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Full Name</Text>
                        <Controller
                            control={control}
                            name="fullName"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    placeholder="John Doe"
                                    placeholderTextColor={colors.tabIconDefault}
                                />
                            )}
                        />
                        {errors.fullName && <Text style={[styles.error, { color: colors.error }]}>{errors.fullName.message}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
                        <Controller
                            control={control}
                            name="email"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    placeholder="john@example.com"
                                    placeholderTextColor={colors.tabIconDefault}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            )}
                        />
                        {errors.email && <Text style={[styles.error, { color: colors.error }]}>{errors.email.message}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Age</Text>
                        <Controller
                            control={control}
                            name="age"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    placeholder="25"
                                    placeholderTextColor={colors.tabIconDefault}
                                    keyboardType="numeric"
                                />
                            )}
                        />
                        {errors.age && <Text style={[styles.error, { color: colors.error }]}>{errors.age.message}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.text }]}>Bio</Text>
                        <Controller
                            control={control}
                            name="bio"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={[styles.input, styles.textArea, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    placeholder="Tell us about yourself"
                                    placeholderTextColor={colors.tabIconDefault}
                                    multiline
                                    numberOfLines={4}
                                />
                            )}
                        />
                        {errors.bio && <Text style={[styles.error, { color: colors.error }]}>{errors.bio.message}</Text>}
                    </View>
                </View>

                <View style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                    <View style={styles.row}>
                        <Text style={[styles.rowLabel, { color: colors.text }]}>Enable Notifications</Text>
                        <Controller
                            control={control}
                            name="notifications"
                            render={({ field: { onChange, value } }) => (
                                <Switch
                                    value={value}
                                    onValueChange={onChange}
                                    trackColor={{ false: '#767577', true: colors.tint }}
                                />
                            )}
                        />
                    </View>

                    <View style={[styles.divider, { backgroundColor: colors.border }]} />

                    <View style={styles.row}>
                        <Text style={[styles.rowLabel, { color: colors.text }]}>Accept Terms</Text>
                        <Controller
                            control={control}
                            name="terms"
                            render={({ field: { onChange, value } }) => (
                                <Switch
                                    value={value}
                                    onValueChange={onChange}
                                    trackColor={{ false: '#767577', true: colors.tint }}
                                />
                            )}
                        />
                    </View>
                    {errors.terms && <Text style={[styles.error, { color: colors.error, marginTop: 0 }]}>{errors.terms.message}</Text>}
                </View>

                <Button
                    title="Submit Form"
                    onPress={handleSubmit(onSubmit)}
                    style={styles.button}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    card: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        borderWidth: 1,
        padding: 12,
        borderRadius: 12,
        fontSize: 16,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    error: {
        fontSize: 12,
        marginTop: 4,
        marginLeft: 4,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 4,
    },
    rowLabel: {
        fontSize: 16,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        marginVertical: 12,
    },
    button: {
        marginBottom: 40,
    },
});
