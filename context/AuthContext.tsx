import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

type User = {
    email: string;
    name: string;
};

type AuthContextType = {
    user: User | null;
    isLoading: boolean;
    signIn: (email: string) => Promise<void>;
    signUp: (email: string, name: string) => Promise<void>;
    signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkUser();
    }, []);

    const checkUser = async () => {
        try {
            const jsonUser = await AsyncStorage.getItem('user');
            if (jsonUser) {
                setUser(JSON.parse(jsonUser));
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    const signIn = async (email: string) => {
        setIsLoading(true);
        // Mock API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const mockUser = { email, name: 'User' };
        setUser(mockUser);
        await AsyncStorage.setItem('user', JSON.stringify(mockUser));
        setIsLoading(false);
        router.replace('/(tabs)');
    };

    const signUp = async (email: string, name: string) => {
        setIsLoading(true);
        // Mock API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const mockUser = { email, name };
        setUser(mockUser);
        await AsyncStorage.setItem('user', JSON.stringify(mockUser));
        setIsLoading(false);
        router.replace('/(tabs)');
    };

    const signOut = async () => {
        setIsLoading(true);
        setUser(null);
        await AsyncStorage.removeItem('user');
        setIsLoading(false);
        router.replace('/(auth)/login');
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};
