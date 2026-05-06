import React from "react";
import { View, Text, SafeAreaView, StyleSheet } from "react-native";

export default function DetailScreen({ route }) {
    const { dataLaporan } = route.params;

    const isMesin = dataLaporan.kategori === "Mesin";

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Informasi Laporan</Text>

                <View style={styles.row}>
                    <Text style={styles.label}>Nama Pelapor:</Text>
                    <Text style={styles.value}>{dataLaporan.nama}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Kereta:</Text>
                    <Text style={styles.value}>{dataLaporan.kereta}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Kategori:</Text>
                    <Text style={[
                        styles.value,
                        { color: isMesin ? "red" : "blue", fontWeight: "bold" }
                    ]}>
                        {dataLaporan.kategori}
                    </Text>
                </View>

                <View style={{ marginTop: 10 }}>
                    <Text style={styles.label}>Deskripsi:</Text>
                    <Text style={styles.deskripsi}>
                        {dataLaporan.deskripsi}
                    </Text>
                </View>

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F5",
        padding: 20
    },

    card: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        elevation: 2
    },

    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 15,
        color: "#0056A0"
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10
    },

    label: {
        fontWeight: "bold",
        color: "#555"
    },

    value: {
        color: "#333"
    },

    deskripsi: {
        marginTop: 5,
        color: "#444",
        lineHeight: 20
    }
});