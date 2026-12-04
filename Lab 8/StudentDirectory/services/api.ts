import axios from "axios";
import Constants from "expo-constants";
import { Platform } from "react-native";

const PORT = 3000;

function resolveBaseUrl(): string {
    const fromEnv = process.env.EXPO_PUBLIC_API_URL;
    if (fromEnv) return fromEnv;

    if (Platform.OS === "web") return `http://localhost:${PORT}`;

    const host = Constants.expoConfig?.hostUri?.split(":")[0];
    if (host && !host.endsWith(".exp.direct")) return `http://${host}:${PORT}`;

    return Platform.OS === "android" ? `http://10.0.2.2:${PORT}` : `http://localhost:${PORT}`;
}

export const BASE_URL = resolveBaseUrl();

export const api = axios.create({
    baseURL: BASE_URL,
    timeout: 8000,
    headers: {
        "Content-Type": "application/json",
    },
});
