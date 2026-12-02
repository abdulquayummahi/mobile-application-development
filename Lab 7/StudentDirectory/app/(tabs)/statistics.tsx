// app/(tabs)/statistics.tsx

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useState } from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import StatBar from "@/components/stat-bar";
import { LAST_OPENED_KEY, STORAGE_KEY, useStudents } from "@/context/students-context";

const BAR_COLOURS = ["#0D9488", "#185FA5", "#7C3AED", "#F59E0B", "#EF4444", "#059669"];

export default function Statistics() {
    const { students, dispatch } = useStudents();

    // Derived value 1: department breakdown
    // Only recomputes when students changes.
    const deptStats = useMemo(() => {
        const counts: Record<string, number> = {};
        students.forEach((s) => {
            counts[s.department] = (counts[s.department] ?? 0) + 1;
        });
        return Object.entries(counts)
            .map(([dept, count]) => ({ dept, count }))
            .sort((a, b) => b.count - a.count);
    }, [students]);

    // Derived value 2: top skills ranking
    const topSkills = useMemo(() => {
        const counts: Record<string, number> = {};
        students.forEach((s) => {
            s.skills.forEach((skill) => {
                counts[skill] = (counts[skill] ?? 0) + 1;
            });
        });
        return Object.entries(counts)
            .map(([skill, count]) => ({ skill, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5);
    }, [students]);

    // Exercise 3: read the last-opened time once when this screen mounts
    const [lastOpened, setLastOpened] = useState<string | null>(null);

    useEffect(() => {
        AsyncStorage.getItem(LAST_OPENED_KEY)
            .then((value) => setLastOpened(value))
            .catch((err) => console.error("AsyncStorage read error:", err));
    }, []);

    // Exercise 1: clear the saved list, then restore the default students.
    // removeItem is awaited first, so storage is empty before RESET triggers the save effect.
    const clearStorage = async () => {
        try {
            await AsyncStorage.removeItem(STORAGE_KEY);
            dispatch({ type: "RESET" });
        } catch (err) {
            console.error("AsyncStorage clear error:", err);
        }
    };

    const handleClearStorage = () => {
        const message = "Delete all saved data and restore the original student list?";

        if (Platform.OS === "web") {
            if (window.confirm(message)) {
                clearStorage();
            }
            return;
        }

        Alert.alert("Clear Storage", message, [
            { text: "Cancel", style: "cancel" },
            { text: "Clear", style: "destructive", onPress: clearStorage },
        ]);
    };

    return (
        <SafeAreaView style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryNumber}>{students.length}</Text>
                    <Text style={styles.summaryLabel}>Total Students</Text>
                    {lastOpened && <Text style={styles.lastOpened}>Last opened: {new Date(lastOpened).toLocaleString()}</Text>}
                </View>

                <Text style={styles.sectionTitle}>By Department</Text>
                <View style={styles.card}>
                    {deptStats.map(({ dept, count }, i) => (
                        <StatBar key={dept} label={dept} count={count} total={students.length} colour={BAR_COLOURS[i % BAR_COLOURS.length]} />
                    ))}
                </View>

                <Text style={styles.sectionTitle}>Top Skills</Text>
                <View style={styles.card}>
                    {topSkills.map(({ skill, count }, i) => (
                        <View key={skill} style={styles.skillRow}>
                            <Text style={styles.rank}>#{i + 1}</Text>
                            <Text style={styles.skillName}>{skill}</Text>
                            <Text style={styles.skillCount}>
                                {count} student{count !== 1 ? "s" : ""}
                            </Text>
                        </View>
                    ))}
                </View>

                <Pressable style={styles.clearButton} onPress={handleClearStorage}>
                    <Text style={styles.clearText}>Clear Storage</Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: "#F0F4F8" },
    content: { padding: 16, paddingBottom: 40 },
    summaryCard: { backgroundColor: "#0D1F4E", borderRadius: 14, padding: 24, alignItems: "center", marginBottom: 20 },
    summaryNumber: { fontSize: 48, fontWeight: "800", color: "#FFFFFF" },
    summaryLabel: { fontSize: 14, color: "#CCFBF1", marginTop: 4 },
    lastOpened: { fontSize: 12, color: "#94A3B8", marginTop: 10 },
    sectionTitle: {
        fontSize: 11,
        fontWeight: "700",
        color: "#94A3B8",
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: 10,
        marginTop: 4,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    skillRow: { flexDirection: "row", alignItems: "center", paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: "#F1F5F9" },
    rank: { fontSize: 14, fontWeight: "700", color: "#0D9488", width: 32 },
    skillName: { flex: 1, fontSize: 14, color: "#334155" },
    skillCount: { fontSize: 12, color: "#94A3B8" },
    clearButton: {
        paddingVertical: 12,
        alignItems: "center",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#EF4444",
        backgroundColor: "#FFFFFF",
    },
    clearText: { color: "#EF4444", fontSize: 14, fontWeight: "700" },
});
