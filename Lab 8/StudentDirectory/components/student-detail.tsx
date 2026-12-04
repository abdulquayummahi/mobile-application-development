import axios from "axios";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Platform, Pressable, StyleSheet, Text, View } from "react-native";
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
                if (axios.isAxiosError(err) && err.response?.status === 404) {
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
            <Text style={styles.idBadge}>ID: {shown.studentId}</Text>

            <View style={styles.divider} />

            <Text style={styles.sectionLabel}>About</Text>
            <Text style={styles.bio}>{shown.bio}</Text>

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
