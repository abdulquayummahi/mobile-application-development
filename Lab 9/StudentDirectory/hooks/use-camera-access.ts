import { useCameraPermissions } from "expo-camera";
import { useEffect } from "react";
import { AppState } from "react-native";

export function useCameraAccess() {
    const [permission, requestPermission, getPermission] = useCameraPermissions();

    useEffect(() => {
        const subscription = AppState.addEventListener("change", (state) => {
            if (state === "active") getPermission();
        });
        return () => subscription.remove();
    }, [getPermission]);

    const isBlocked = permission?.status === "denied" && !permission.canAskAgain;

    return { permission, requestPermission, isBlocked };
}
