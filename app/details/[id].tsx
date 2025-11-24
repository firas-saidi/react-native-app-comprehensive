import { useLocalSearchParams, Stack } from 'expo-router';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useFetch } from '../../hooks/useFetch';

type Post = {
    id: number;
    title: string;
    body: string;
};

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const { data, loading, error } = useFetch<Post>(`https://jsonplaceholder.typicode.com/posts/${id}`);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (error || !data) {
        return (
            <View style={styles.center}>
                <Text>Error loading details</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'Post Details' }} />
            <Text style={styles.title}>{data.title}</Text>
            <Text style={styles.body}>{data.body}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    body: {
        fontSize: 16,
        lineHeight: 24,
        color: '#333',
    },
});
