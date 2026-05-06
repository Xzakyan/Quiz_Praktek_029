import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    Alert,
    ScrollView
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { supabase } from "../services/supabase";

const FormScreen = ({ navigation }) => {
    const [nama, setNama] = useState("");
    const [kereta, setKereta] = useState("");
    const [kategori, setKategori] = useState("Mesin");
    const [deskripsi, setDeskripsi] = useState("");

    const isValid = deskripsi.length >= 20;

    const handleSubmit = async () => {
        if (!isValid) {
            Alert.alert("Error", "Deskripsi minimal 20 karakter!");
            return;
        }

        const { error } = await supabase
            .from("laporan")
            .insert([
                {
                    nama: nama,
                    kereta: kereta,
                    kategori: kategori,
                    deskripsi: deskripsi
                }
            ]);

        if (error) {
            Alert.alert("Error", error.message);
            return;
        }

        Alert.alert(
            "Sukses",
            "Laporan berhasil dikirim!",
            [
                {
                    text: "OK",
                    onPress: () => navigation.navigate("History")
                }
            ]
        );

        // reset
        setNama("");
        setKereta("");
        setKategori("Mesin");
        setDeskripsi("");
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>

                <Text style={styles.title}>Formulir Laporan</Text>

                <Text style={styles.label}>Nama Pelapor</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Masukkan nama"
                    value={nama}
                    onChangeText={setNama}
                />

                <Text style={styles.label}>ID Kereta</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Contoh: Argo Bromo"
                    value={kereta}
                    onChangeText={setKereta}
                />

                <Text style={styles.label}>Kategori Masalah</Text>
                <View style={styles.pickerWrapper}>
                    <Picker
                        selectedValue={kategori}
                        onValueChange={(itemValue) => setKategori(itemValue)}
                    >
                        <Picker.Item label="Kendala Mesin" value="Mesin" />
                        <Picker.Item label="Fasilitas" value="Fasilitas" />
                    </Picker>
                </View>

                <Text style={styles.label}>Deskripsi Masalah</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Minimal 20 karakter..."
                    value={deskripsi}
                    onChangeText={setDeskripsi}
                    multiline
                />

                <Text style={[
                    styles.validationText,
                    { color: isValid ? "green" : "red" }
                ]}>
                    {isValid
                        ? "Deskripsi sudah valid"
                        : "Minimal 20 karakter"}
                </Text>

                <TouchableOpacity
                    style={[
                        styles.button,
                        isValid ? styles.buttonActive : styles.buttonDisabled
                    ]}
                    disabled={!isValid}
                    onPress={handleSubmit}
                >
                    <Text style={styles.buttonText}>Kirim Laporan</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F5"
    },

    content: {
        padding: 20
    },

    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#0056A0",
        marginBottom: 20
    },

    label: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 8
    },

    input: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        elevation: 2
    },

    pickerWrapper: {
        backgroundColor: "white",
        borderRadius: 10,
        marginBottom: 15,
        elevation: 2
    },

    textArea: {
        height: 100,
        textAlignVertical: "top"
    },

    validationText: {
        marginBottom: 15,
        fontSize: 13
    },

    button: {
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        elevation: 2
    },

    buttonActive: {
        backgroundColor: "#3b82f6"
    },

    buttonDisabled: {
        backgroundColor: "#ccc"
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16
    }
});

export default FormScreen;