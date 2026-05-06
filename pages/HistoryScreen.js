import React, { useState, useCallback } from "react";
import {
    View,
    Text,
    SafeAreaView,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    ActivityIndicator
} from "react-native";
import { MaterialIcons } from '@expo/vector-icons';
import { supabase } from "../services/supabase";
import { useFocusEffect } from '@react-navigation/native';

export default function HistoryScreen({ navigation }) {
    const [historyData, setHistoryData] = useState([]);
    const [loading, setLoading] = useState(false);

    // 🔥 ambil data dari Supabase
    const fetchData = async () => {
        setLoading(true);

        const { data, error } = await supabase
            .from("laporan")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.log("ERROR:", error.message);
        } else {
            setHistoryData(data);
        }

        setLoading(false);
    };

    // 🔥 auto refresh setiap buka screen
    useFocusEffect(
        useCallback(() => {
            fetchData();
        }, [])
    );

    const renderItem = ({ item }) => {
        const isMesin = item.kategori === "Mesin";

        return (
            <TouchableOpacity
                style={styles.item}
                onPress={() => navigation.navigate("Detail", { dataLaporan: item })}
            >
                <View style={{ flex: 1 }}>
                    <Text style={styles.nama}>{item.nama}</Text>
                    <Text style={styles.kereta}>{item.kereta}</Text>
                </View>

                <Text style={[
                    styles.kategori,
                    { color: isMesin ? "red" : "blue" }
                ]}>
                    {item.kategori}
                </Text>

                <MaterialIcons
                    name="chevron-right"
                    size={24}
                    color="#999"
                    style={{ marginLeft: 10 }}
                />
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>

            {/* 🔥 Loading */}
            {loading && (
                <ActivityIndicator size="large" style={{ marginTop: 20 }} />
            )}

            <FlatList
                data={historyData}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.content}

                // 🔥 kalau kosong
                ListEmptyComponent={
                    !loading && (
                        <Text style={styles.emptyText}>
                            Belum ada laporan
                        </Text>
                    )
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F5"
    },

    content: {
        padding: 20
    },

    item: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
        elevation: 2
    },

    nama: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#333"
    },

    kereta: {
        fontSize: 13,
        color: "gray",
        marginTop: 4
    },

    kategori: {
        fontWeight: "bold",
        marginRight: 5
    },

    emptyText: {
        textAlign: "center",
        marginTop: 50,
        color: "gray",
        fontSize: 14
    }
});