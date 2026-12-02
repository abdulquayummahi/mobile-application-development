// components/location-field.tsx

import * as Location from "expo-location";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

interface LocationFieldProps {
    value: string;
    onChange: (city: string) => void;
}

export default function LocationField({ value, onChange }: LocationFieldProps) {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const fetchLocation = async () => {
        setLoading(true);
        setMessage(null);
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                setMessage("Permission denied");
                return;
            }

            const loc = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });

            const results = await Location.reverseGeocodeAsync({
                latitude: loc.coords.latitude,
                longitude: loc.coords.longitude,
            });

            const city = results[0]?.city ?? results[0]?.region ?? "Unknown";
            onChange(city);
        } catch {
            setMessage("Could not get your location");
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>Location</Text>
            <Pressable style={[styles.button, loading && styles.buttonDisabled]} onPress={fetchLocation} disabled={loading}>
                {loading ? <ActivityIndicator color="#0D9488" /> : <Text style={styles.buttonText}>Use My Location</Text>}
            </Pressable>
            {value ? <Text style={styles.city}>Detected city: {value}</Text> : null}
            {message ? <Text style={styles.error}>{message}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { marginBottom: 16 },
    label: { fontSize: 13, fontWeight: "600", color: "#334155", marginBottom: 6 },
    button: {
        borderWidth: 1,
        borderColor: "#0D9488",
        borderRadius: 10,
        paddingVertical: 10,
        alignItems: "center",
    },
    buttonDisabled: { opacity: 0.6 },
    buttonText: { color: "#0D9488", fontSize: 14, fontWeight: "600" },
    city: { marginTop: 8, fontSize: 13, color: "#0D1F4E" },
    error: { marginTop: 8, fontSize: 12, color: "#EF4444" },
});
