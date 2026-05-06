import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { MaterialIcons } from '@expo/vector-icons';

const HomeScreen = ({ navigation }) => {
    const [currentTime, setCurrentTime] = useState('Memuat jam...');

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString('id-ID'));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>

                {/* Header */}
                <View style={styles.headerRow}>
                    <Text style={styles.title}>KAI Response</Text>
                    <Text style={styles.clockText}>{currentTime}</Text>
                </View>

                {/* User Card */}
                <View style={styles.card}>
                    <View style={styles.icon}>
                        <MaterialIcons name="person" size={40} color="#555" />
                    </View>
                    <View>
                        <Text style={styles.name}>Zaky Auliya Nugroho</Text>
                        <Text>Penumpang</Text>
                    </View>
                </View>

                {/* Info Kereta */}
                <View style={styles.classCard}>
                    <Text style={styles.subtitle}>Perjalanan Hari Ini</Text>
                    <Text style={{ fontWeight: 'bold' }}>Argo Bromo</Text>
                    <Text>08:00</Text>
                    <Text>Jakarta - Surabaya</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    content: { padding: 20 },

    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
    },

    title: { fontSize: 22, fontWeight: 'bold', color: '#0056A0' },
    clockText: { fontSize: 14, color: '#0056A0' },

    card: {
        flexDirection: 'row',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        alignItems: 'center',
        elevation: 2
    },

    icon: { marginRight: 15 },
    name: { fontSize: 16, fontWeight: 'bold' },

    classCard: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        elevation: 2,
        marginBottom: 20
    },

    subtitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },

    button: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#3b82f6',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15
    },

    buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

    statsCard: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        elevation: 2
    },

    statBox: { alignItems: 'center' },
    statNumber: { fontSize: 20, fontWeight: 'bold' },
    statLabel: { fontSize: 12, color: 'gray' }
});

export default HomeScreen;