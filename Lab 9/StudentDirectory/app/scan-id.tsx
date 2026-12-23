import { BarcodeScanningResult, CameraView } from "expo-camera";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { useScan } from "@/context/scan-context";
import { STUDENT_ID_PATTERN } from "@/data/students";
import { useCameraAccess } from "@/hooks/use-camera-access";

export default function ScanIdScreen() {
    const { permission, requestPermission, isBlocked } = useCameraAccess();
    const { setScannedId } = useScan();
    const acceptedRef = useRef(false);
    const [hint, setHint] = useState("Point the camera at the QR code on a student ID.");

    const goBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(tabs)/add-student");
        }
    };

    const handleScan = ({ data }: BarcodeScanningResult) => {
        if (acceptedRef.current) return;

        const value = data.trim();
        if (!STUDENT_ID_PATTERN.test(value)) {
            setHint("That code is not a student ID. Try another one.");
            return;
        }

        acceptedRef.current = true;
        setScannedId(value);
        goBack();
    };

    if (!permission) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#0D9488" />
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View style={styles.center}>
                <Text style={styles.title}>Camera access needed</Text>
                <Text style={styles.message}>
                    {isBlocked
                        ? "Camera access is turned off for this app. Turn it on in Settings to scan an ID."
                        : "Allow the camera to scan the QR code on a student ID. You can also go back and type the ID."}
                </Text>
                <Pressable style={styles.button} onPress={() => (isBlocked ? Linking.openSettings() : requestPermission())}>
                    <Text style={styles.buttonText}>{isBlocked ? "Open Settings" : "Allow Camera"}</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            <CameraView style={styles.camera} facing="back" barcodeScannerSettings={{ barcodeTypes: ["qr"] }} onBarcodeScanned={handleScan} />
            <View style={styles.footer}>
                <Text style={styles.hint}>{hint}</Text>
                <Pressable style={styles.button} onPress={goBack}>
                    <Text style={styles.buttonText}>Cancel</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: "#0D1F4E" },
    camera: { flex: 1 },
    footer: { padding: 20, paddingBottom: 36, gap: 14, alignItems: "center" },
    hint: { fontSize: 14, color: "#FFFFFF", textAlign: "center" },
    center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 32, gap: 12, backgroundColor: "#FFFFFF" },
    title: { fontSize: 18, fontWeight: "800", color: "#0D1F4E" },
    message: { fontSize: 14, lineHeight: 21, color: "#64748B", textAlign: "center" },
    button: { backgroundColor: "#0D9488", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
    buttonText: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 },
});
