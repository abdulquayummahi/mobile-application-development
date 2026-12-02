import { router } from "expo-router";
import { ActivityIndicator, Alert, FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import StudentItem from "@/components/student-item";
import { Student } from "@/data/students";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "@/components/search-bar";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import StudentDetail from "@/components/student-detail";
import { useStudents } from "@/context/students-context";
import { useDebounce } from "@/hooks/use-debounce";

export default function HomeScreen() {
    const [query, setQuery] = useState<string>("");

    const searchRef = useRef<TextInput>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            searchRef.current?.focus();
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    const debouncedQuery = useDebounce(query, 300);

    const { students, dispatch, isLoading } = useStudents();

    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const handleSelect = useCallback((student: Student) => {
        setSelectedStudent((prev) => (prev?.id === student.id ? null : student));
    }, []);

    const selected = students.find((s) => s.id === selectedStudent?.id) ?? null;

    const filtered = useMemo(() => {
        return students.filter((s) => {
            return (
                s.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
                s.department.toLowerCase().includes(debouncedQuery.toLowerCase())
            );
        });
    }, [students, debouncedQuery]);

    const resetDirectory = () => {
        dispatch({ type: "RESET" });
        setSelectedStudent(null);
    };

    const handleReset = () => {
        const message = "Restore the original list of students? Any students you added or removed will be lost.";

        if (Platform.OS === "web") {
            if (window.confirm(message)) {
                resetDirectory();
            }
            return;
        }

        Alert.alert("Reset Directory", message, [
            { text: "Cancel", style: "cancel" },
            { text: "Reset", style: "destructive", onPress: resetDirectory },
        ]);
    };

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#0D9488" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.titleBar}>
                <Text style={styles.title}>Student Directory</Text>
                <View style={styles.actions}>
                    <Pressable style={styles.resetButton} onPress={handleReset}>
                        <Text style={styles.addButtonText}>Reset</Text>
                    </Pressable>
                    <Pressable style={styles.addButton} onPress={() => router.push("/(tabs)/add-student")}>
                        <Text style={styles.addButtonText}>+ Add</Text>
                    </Pressable>
                </View>
            </View>

            <SearchBar ref={searchRef} value={query} onChangeText={setQuery} />

            <FlatList
                data={filtered}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <StudentItem student={item} onPress={handleSelect} isSelected={selectedStudent?.id === item.id} />}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>No students match &quot;{query}&quot;</Text>
                    </View>
                }
            />

            {selected && <StudentDetail student={selected} />}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F0F4F8",
    },
    titleContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    stepContainer: {
        gap: 8,
        marginBottom: 8,
    },
    reactLogo: {
        height: 178,
        width: 290,
        bottom: 0,
        left: 0,
        position: "absolute",
    },
    titleBar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: "#0D1F4E",
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#FFFFFF",
    },
    actions: {
        flexDirection: "row",
        gap: 8,
    },
    resetButton: {
        backgroundColor: "#EF4444",
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 8,
    },
    addButton: {
        backgroundColor: "#0D9488",
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 8,
    },
    addButtonText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 13,
    },
    count: {
        fontSize: 12,
        color: "#CCFBF1",
    },
    empty: {
        padding: 40,
        alignItems: "center",
    },
    emptyText: {
        fontSize: 14,
        color: "#94A3B8",
    },
});
