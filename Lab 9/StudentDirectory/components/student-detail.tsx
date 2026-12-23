import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Linking, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useStudents } from "../context/students-context";
import { Student } from "../data/students";
import { showAlert } from "../services/alert";
import { api } from "../services/api";

interface StudentDetailProps {
    student: Student;
}

export default function StudentDetail({ student }: StudentDetailProps) {
    const { dispatch } = useStudents();
    const [latest, setLatest] = useState<Student | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        let cancelled = false;
        setIsRefreshing(true);

        api.get<Student>(`/students/${student.id}`)
            .then(({ data }) => {
                if (!cancelled) setLatest(data);
            })
            .catch((err) => {
                if (cancelled) return;
                if (isAxiosError(err) && err.response?.status === 404) {
                    showAlert("Not Found", "This student no longer exists on the server.");
                    dispatch({ type: "REMOVE_STUDENT", payload: student.id });
                }
            })
            .finally(() => {
                if (!cancelled) setIsRefreshing(false);
            });

        return () => {
            cancelled = true;
        };
    }, [student.id, dispatch]);

    const shown = latest && latest.id === student.id ? latest : student;

    const [isEditing, setIsEditing] = useState(false);
    const [bioDraft, setBioDraft] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        setIsEditing(false);
    }, [student.id]);

    const startEditing = () => {
        setBioDraft(shown.bio);
        setIsEditing(true);
    };

    const saveBio = async () => {
        setIsSaving(true);
        try {
            const { data } = await api.patch<Student>(`/students/${student.id}`, { bio: bioDraft.trim() });
            setLatest(data);
            dispatch({ type: "UPDATE_STUDENT", payload: data });
            setIsEditing(false);
        } catch {
            showAlert("Error", "Could not update the bio. Is the server running?");
        } finally {
            setIsSaving(false);
        }
    };

    const hasCoordinates = shown.latitude !== undefined && shown.longitude !== undefined;

    const openInMaps = async () => {
        try {
            await Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${shown.latitude},${shown.longitude}`);
        } catch {
            showAlert("Error", "Could not open the map.");
        }
    };

    const removeStudent = async () => {
        try {
            await api.delete(`/students/${student.id}`);
            dispatch({ type: "REMOVE_STUDENT", payload: student.id });
        } catch {
            showAlert("Error", "Could not remove student. Is the server running?");
        }
    };

    const handleRemove = () => {
        const message = `Remove ${student.name} from the directory?`;

        if (Platform.OS === "web") {
            if (window.confirm(message)) {
                removeStudent();
            }
            return;
        }

        Alert.alert("Remove Student", message, [
            { text: "Cancel", style: "cancel" },
            { text: "Remove", style: "destructive", onPress: removeStudent },
        ]);
    };

    return (
        <View style={styles.card}>
            <View style={styles.headerRow}>
                <Text style={styles.name}>{shown.name}</Text>
                {isRefreshing && <ActivityIndicator size="small" color="#0D9488" />}
            </View>
            <Text style={styles.department}>{shown.department}</Text>
            {shown.location ? <Text style={styles.location}>📍 {shown.location}</Text> : null}
            {hasCoordinates && (
                <Pressable style={styles.mapsButton} onPress={openInMaps}>
                    <Text style={styles.mapsText}>Open in Maps</Text>
                </Pressable>
            )}
            <Text style={styles.idBadge}>ID: {shown.studentId}</Text>

            <View style={styles.divider} />

            <View style={styles.sectionRow}>
                <Text style={styles.sectionLabel}>About</Text>
                {!isEditing && (
                    <Pressable onPress={startEditing} hitSlop={8}>
                        <Text style={styles.editLink}>Edit Bio</Text>
                    </Pressable>
                )}
            </View>

            {isEditing ? (
                <View style={styles.editBox}>
                    <TextInput
                        style={styles.bioInput}
                        value={bioDraft}
                        onChangeText={setBioDraft}
                        multiline
                        autoFocus
                        placeholder="Write a short bio..."
                        placeholderTextColor="#94A3B8"
                    />
                    <View style={styles.editActions}>
                        <Pressable style={styles.cancelButton} onPress={() => setIsEditing(false)} disabled={isSaving}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </Pressable>
                        <Pressable
                            style={[styles.saveButton, (isSaving || bioDraft.trim() === shown.bio) && styles.saveDisabled]}
                            onPress={saveBio}
                            disabled={isSaving || bioDraft.trim() === shown.bio}
                        >
                            {isSaving ? <ActivityIndicator size="small" color="#FFFFFF" /> : <Text style={styles.saveText}>Save</Text>}
                        </Pressable>
                    </View>
                </View>
            ) : (
                <Text style={styles.bio}>{shown.bio}</Text>
            )}

            <Text style={styles.sectionLabel}>Skills</Text>
            <View style={styles.skillsRow}>
                {shown.skills.map((skill, index) => (
                    <View key={index} style={styles.skillBadge}>
                        <Text style={styles.skillText}>{skill}</Text>
                    </View>
                ))}
            </View>

            <Pressable style={styles.removeButton} onPress={handleRemove}>
                <Text style={styles.removeText}>Remove from Directory</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    sectionRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    editLink: {
        fontSize: 12,
        fontWeight: "600",
        color: "#0D9488",
        marginBottom: 6,
    },
    editBox: {
        marginBottom: 14,
    },
    bioInput: {
        minHeight: 70,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: 8,
        padding: 10,
        fontSize: 13,
        color: "#1E293B",
        textAlignVertical: "top",
    },
    editActions: {
        flexDirection: "row",
        justifyContent: "flex-end",
        gap: 8,
        marginTop: 8,
    },
    cancelButton: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#CBD5E1",
    },
    cancelText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#64748B",
    },
    saveButton: {
        minWidth: 64,
        alignItems: "center",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: "#0D9488",
    },
    saveDisabled: {
        backgroundColor: "#CBD5E1",
    },
    saveText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#FFFFFF",
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    card: {
        margin: 12,
        padding: 20,
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
    },
    name: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#0D1F4E",
        marginBottom: 2,
    },
    department: {
        fontSize: 13,
        color: "#0D9488",
        marginBottom: 6,
    },
    location: { fontSize: 13, color: "#64748B", marginTop: 4, marginBottom: 8 },
    mapsButton: {
        alignSelf: "flex-start",
        backgroundColor: "#0D9488",
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 8,
        marginBottom: 12,
    },
    mapsText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#FFFFFF",
    },
    idBadge: {
        fontSize: 11,
        color: "#0D9488",
        backgroundColor: "#E1F5EE",
        alignSelf: "flex-start",
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
        overflow: "hidden",
        marginBottom: 14,
    },
    divider: {
        height: 1,
        backgroundColor: "#F1F5F9",
        marginBottom: 14,
    },
    sectionLabel: {
        fontSize: 11,
        fontWeight: "700",
        color: "#94A3B8",
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: 6,
    },
    bio: {
        fontSize: 13,
        color: "#64748B",
        lineHeight: 20,
        marginBottom: 14,
    },
    skillsRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },
    skillBadge: {
        backgroundColor: "#EFF6FF",
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderWidth: 1,
        borderColor: "#BFDBFE",
    },
    skillText: {
        fontSize: 12,
        color: "#1D4ED8",
        fontWeight: "500",
    },
    removeButton: {
        marginTop: 16,
        paddingVertical: 10,
        alignItems: "center",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#EF4444",
    },
    removeText: {
        color: "#EF4444",
        fontSize: 13,
        fontWeight: "600",
    },
});
