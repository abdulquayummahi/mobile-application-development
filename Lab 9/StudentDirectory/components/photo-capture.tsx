import { CameraView } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { useRef, useState } from "react";
import { ActivityIndicator, Image, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { useCameraAccess } from "../hooks/use-camera-access";
import { showAlert } from "../services/alert";

interface PhotoCaptureProps {
    value: string | null;
    onChange: (photo: string | null) => void;
}

function toDataUri(base64: string, mimeType = "image/jpeg") {
    return base64.startsWith("data:") ? base64 : `data:${mimeType};base64,${base64}`;
}

export default function PhotoCapture({ value, onChange }: PhotoCaptureProps) {
    const { permission, requestPermission, isBlocked } = useCameraAccess();
    const cameraRef = useRef<CameraView>(null);
    const [cameraOpen, setCameraOpen] = useState(false);
    const [isTaking, setIsTaking] = useState(false);

    const openCamera = async () => {
        if (permission?.granted) {
            setCameraOpen(true);
            return;
        }

        const result = await requestPermission();

        if (result.granted) {
            setCameraOpen(true);
        } else {
            showAlert("Camera permission needed", "Allow camera access to take a profile photo, or choose one from your library.");
        }
    };

    const takePhoto = async () => {
        if (!cameraRef.current || isTaking) return;

        setIsTaking(true);
        try {
            const photo = await cameraRef.current.takePictureAsync({ quality: 0.2, base64: true });
            if (photo?.base64) {
                onChange(toDataUri(photo.base64));
            }
            setCameraOpen(false);
        } catch {
            showAlert("Error", "Could not take the photo. Please try again.");
        } finally {
            setIsTaking(false);
        }
    };

    const pickFromLibrary = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ["images"],
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.2,
                base64: true,
            });
            if (result.canceled) return;

            const picture = result.assets[0];
            if (picture?.base64) {
                onChange(toDataUri(picture.base64, picture.mimeType));
            }
        } catch {
            showAlert("Error", "Could not open the photo library.");
        }
    };

    if (cameraOpen) {
        return (
            <View style={styles.container}>
                <Text style={styles.label}>Profile Photo</Text>
                <View style={styles.cameraBox}>
                    <CameraView ref={cameraRef} style={styles.camera} facing="front" />
                </View>
                <View style={styles.row}>
                    <Pressable style={[styles.button, styles.primary]} onPress={takePhoto} disabled={isTaking}>
                        {isTaking ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryText}>Capture</Text>}
                    </Pressable>
                    <Pressable style={[styles.button, styles.secondary]} onPress={() => setCameraOpen(false)}>
                        <Text style={styles.secondaryText}>Cancel</Text>
                    </Pressable>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Profile Photo</Text>
            <View style={styles.row}>
                {value ? (
                    <Image source={{ uri: value }} style={styles.preview} />
                ) : (
                    <View style={[styles.preview, styles.placeholder]}>
                        <Text style={styles.placeholderText}>No photo</Text>
                    </View>
                )}
                <View style={styles.column}>
                    <Pressable style={[styles.button, styles.primary]} onPress={openCamera}>
                        <Text style={styles.primaryText}>{value ? "Retake Photo" : "Take Photo"}</Text>
                    </Pressable>
                    <Pressable style={[styles.button, styles.secondary]} onPress={pickFromLibrary}>
                        <Text style={styles.secondaryText}>Choose from Library</Text>
                    </Pressable>
                    {value && (
                        <Pressable style={[styles.button, styles.secondary]} onPress={() => onChange(null)}>
                            <Text style={styles.secondaryText}>Remove</Text>
                        </Pressable>
                    )}
                </View>
            </View>

            {isBlocked && (
                <View style={styles.blockedBox}>
                    <Text style={styles.blockedText}>Camera access is turned off for this app. Turn it on in Settings to take a photo.</Text>
                    <Pressable style={[styles.button, styles.primary]} onPress={() => Linking.openSettings()}>
                        <Text style={styles.primaryText}>Open Settings</Text>
                    </Pressable>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginBottom: 20 },
    label: { fontSize: 13, fontWeight: "600", color: "#0D1F4E", marginBottom: 8 },
    row: { flexDirection: "row", alignItems: "center", gap: 12 },
    column: { gap: 8 },
    cameraBox: { height: 300, borderRadius: 12, overflow: "hidden", marginBottom: 12 },
    camera: { flex: 1 },
    preview: { width: 88, height: 88, borderRadius: 44 },
    placeholder: { backgroundColor: "#E2E8F0", alignItems: "center", justifyContent: "center" },
    placeholderText: { fontSize: 11, color: "#64748B" },
    button: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, alignItems: "center" },
    primary: { backgroundColor: "#0D9488" },
    primaryText: { color: "#FFFFFF", fontWeight: "700", fontSize: 13 },
    secondary: { backgroundColor: "#F0F4F8" },
    secondaryText: { color: "#0D1F4E", fontWeight: "600", fontSize: 13 },
    blockedBox: { marginTop: 12, padding: 14, gap: 10, borderRadius: 12, backgroundColor: "#FEF2F2", alignItems: "flex-start" },
    blockedText: { fontSize: 13, lineHeight: 19, color: "#991B1B" },
});
