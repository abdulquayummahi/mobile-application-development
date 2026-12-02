import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useReducer, useState } from "react";
import { Student, STUDENTS } from "../data/students";
import { StudentsAction, StudentsState, studentsReducer } from "./students-reducer";

interface StudentsContextValue {
    students: StudentsState;
    dispatch: React.Dispatch<StudentsAction>;
    isLoading: boolean;
}

const StudentsContext = createContext<StudentsContextValue | null>(null);

export const STORAGE_KEY = "@student_directory";
const STUDENT_KEY_PREFIX = "@student_";
const studentKey = (id: string) => STUDENT_KEY_PREFIX + id;

export const LAST_OPENED_KEY = "@last_opened";

export function StudentsProvider({ children }: { children: React.ReactNode }) {
    const [students, dispatch] = useReducer(studentsReducer, STUDENTS);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            const raw = await AsyncStorage.getItem(STORAGE_KEY);
            if (!raw) return;

            const parsed = JSON.parse(raw) as (string | Student)[];

            if (parsed.length > 0 && typeof parsed[0] !== "string") {
                dispatch({ type: "LOAD", payload: parsed as Student[] });
                return;
            }

            const ids = parsed as string[];
            const pairs = await AsyncStorage.multiGet(ids.map(studentKey));
            const saved = pairs
                .map(([, value]) => (value ? (JSON.parse(value) as Student) : null))
                .filter((s): s is Student => s !== null);

            dispatch({ type: "LOAD", payload: saved });
        };

        load()
            .then(() => AsyncStorage.setItem(LAST_OPENED_KEY, new Date().toISOString()))
            .catch((err) => console.error("AsyncStorage load error:", err))
            .finally(() => setIsLoading(false));
    }, []);

    useEffect(() => {
        if (isLoading) return;

        const save = async () => {
            await AsyncStorage.multiSet([
                [STORAGE_KEY, JSON.stringify(students.map((s) => s.id))],
                ...students.map((s): [string, string] => [studentKey(s.id), JSON.stringify(s)]),
            ]);

            const current = new Set(students.map((s) => studentKey(s.id)));
            const allKeys = await AsyncStorage.getAllKeys();
            const stale = allKeys.filter((k) => k.startsWith(STUDENT_KEY_PREFIX) && k !== STORAGE_KEY && !current.has(k));
            if (stale.length > 0) {
                await AsyncStorage.multiRemove(stale);
            }
        };

        save().catch((err) => console.error("AsyncStorage save error:", err));
    }, [students, isLoading]);

    return <StudentsContext.Provider value={{ students, dispatch, isLoading }}>{children}</StudentsContext.Provider>;
}

export function useStudents(): StudentsContextValue {
    const ctx = useContext(StudentsContext);
    if (!ctx) {
        throw new Error("useStudents must be used inside a StudentsProvider");
    }
    return ctx;
}
