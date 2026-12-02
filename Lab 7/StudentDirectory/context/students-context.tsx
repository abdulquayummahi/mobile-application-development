// context/students-context.tsx

import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useReducer, useState } from "react";
import { Student, STUDENTS } from "../data/students";
import { StudentsAction, StudentsState, studentsReducer } from "./students-reducer";

// ── Context shape ────────────────────────────────────────
interface StudentsContextValue {
    students: StudentsState;
    dispatch: React.Dispatch<StudentsAction>;
    isLoading: boolean; // true while loading from AsyncStorage
}

const StudentsContext = createContext<StudentsContextValue | null>(null);

// Exercise 2: every student is stored under its own key ("@student_<id>").
// STORAGE_KEY now holds only the ordered list of ids, so the list order survives.
export const STORAGE_KEY = "@student_directory";
const STUDENT_KEY_PREFIX = "@student_";
const studentKey = (id: string) => STUDENT_KEY_PREFIX + id;

// Exercise 3: when the app was last opened (ISO date string)
export const LAST_OPENED_KEY = "@last_opened";

// ── Provider component ───────────────────────────────────
export function StudentsProvider({ children }: { children: React.ReactNode }) {
    const [students, dispatch] = useReducer(studentsReducer, STUDENTS);
    const [isLoading, setIsLoading] = useState(true);

    // ── LOAD: read saved data from disk on mount ──────────
    useEffect(() => {
        const load = async () => {
            const raw = await AsyncStorage.getItem(STORAGE_KEY);
            if (!raw) return;

            const parsed = JSON.parse(raw) as (string | Student)[];

            // Data saved by the single-key version is a full Student[]: load it as-is.
            // The next save converts it to one key per student.
            if (parsed.length > 0 && typeof parsed[0] !== "string") {
                dispatch({ type: "LOAD", payload: parsed as Student[] });
                return;
            }

            const ids = parsed as string[];
            // multiGet returns [key, value] pairs in the same order as the keys
            const pairs = await AsyncStorage.multiGet(ids.map(studentKey));
            const saved = pairs
                .map(([, value]) => (value ? (JSON.parse(value) as Student) : null))
                .filter((s): s is Student => s !== null);

            dispatch({ type: "LOAD", payload: saved });
        };

        load()
            // Exercise 3: record the open time right after the list is loaded
            .then(() => AsyncStorage.setItem(LAST_OPENED_KEY, new Date().toISOString()))
            .catch((err) => console.error("AsyncStorage load error:", err))
            .finally(() => setIsLoading(false));
    }, []); // [] — run once on mount only

    // ── SAVE: write to disk whenever students changes ─────
    useEffect(() => {
        // Skip saving during the initial load phase
        if (isLoading) return;

        const save = async () => {
            // One batch write: the id list plus one entry per student
            await AsyncStorage.multiSet([
                [STORAGE_KEY, JSON.stringify(students.map((s) => s.id))],
                ...students.map((s): [string, string] => [studentKey(s.id), JSON.stringify(s)]),
            ]);

            // Delete the keys of students that are no longer in the list
            const current = new Set(students.map((s) => studentKey(s.id)));
            const allKeys = await AsyncStorage.getAllKeys();
            const stale = allKeys.filter((k) => k.startsWith(STUDENT_KEY_PREFIX) && k !== STORAGE_KEY && !current.has(k));
            if (stale.length > 0) {
                await AsyncStorage.multiRemove(stale);
            }
        };

        save().catch((err) => console.error("AsyncStorage save error:", err));
    }, [students, isLoading]); // re-run when students or isLoading changes

    return <StudentsContext.Provider value={{ students, dispatch, isLoading }}>{children}</StudentsContext.Provider>;
}

// ── Custom hook ──────────────────────────────────────────
export function useStudents(): StudentsContextValue {
    const ctx = useContext(StudentsContext);
    if (!ctx) {
        throw new Error("useStudents must be used inside a StudentsProvider");
    }
    return ctx;
}
