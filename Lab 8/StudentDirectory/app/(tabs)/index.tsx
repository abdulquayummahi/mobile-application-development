import { router } from "expo-router";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import StudentItem from "@/components/student-item";
import { Student } from "@/data/students";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "@/components/search-bar";
import { useCallback, useEffect, useRef, useState } from "react";
import StudentDetail from "@/components/student-detail";
import { useStudents } from "@/context/students-context";
import { useDebounce } from "@/hooks/use-debounce";
import { api } from "@/services/api";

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

    const { students, isLoading, error } = useStudents();

    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const handleSelect = useCallback((student: Student) => {
        setSelectedStudent((prev) => (prev?.id === student.id ? null : student));
    }, []);

    const selected = students.find((s) => s.id === selectedStudent?.id) ?? null;

    const [results, setResults] = useState<Student[] | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [searchError, setSearchError] = useState<string | null>(null);

    useEffect(() => {
        const q = debouncedQuery.trim();

        if (!q) {
            setResults(null);
            setSearchError(null);
            return;
        }

        let cancelled = false;
        setIsSearching(true);

        api.get<Student[]>("/students", { params: { q } })
            .then(({ data }) => {
                if (cancelled) return;
                setResults(data);
                setSearchError(null);
            })
            .catch(() => {
                if (cancelled) return;
                setResults([]);
                setSearchError("Search failed. Is the server running?");
            })
            .finally(() => {
                if (!cancelled) setIsSearching(false);
            });

        return () => {
            cancelled = true;
        };
    }, [debouncedQuery, students]);

    const filtered = results ?? students;

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#0D9488" />
                <Text style={{ marginTop: 12, color: "#64748B" }}>Loading students...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24 }}>
                <Text style={{ fontSize: 18, fontWeight: "bold", color: "#EF4444" }}>Connection Error</Text>
                <Text style={{ color: "#64748B", marginTop: 8, textAlign: "center" }}>{error}</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.titleBar}>
                <Text style={styles.title}>Student Directory</Text>
                <Pressable style={styles.addButton} onPress={() => router.push("/(tabs)/add-student")}>
                    <Text style={styles.addButtonText}>+ Add</Text>
                </Pressable>
            </View>

            <SearchBar ref={searchRef} value={query} onChangeText={setQuery} />

            <FlatList
                data={filtered}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <StudentItem student={item} onPress={handleSelect} isSelected={selectedStudent?.id === item.id} />}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>
                            {isSearching ? "Searching..." : searchError ?? `No students match \u201C${debouncedQuery}\u201D`}
                        </Text>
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
