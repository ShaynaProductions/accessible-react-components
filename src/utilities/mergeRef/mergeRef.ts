import type {Ref, RefCallback} from "react";

export const mergeRef = <T>(...refs: Array<Ref<T> | undefined>): RefCallback<T> => {
    return (instance) => {
        const cleanupCallbacks: Array<() => void> = [];
        const callbackRefsWithCleanup = new Set<RefCallback<T>>();

        refs.forEach((ref) => {
            if (typeof ref === "function") {
                const cleanup = ref(instance);
                if (typeof cleanup === "function") {
                    cleanupCallbacks.push(cleanup);
                    callbackRefsWithCleanup.add(ref);
                }
            } else if (ref != null) {
                ref.current = instance;
            }
        });

        if (cleanupCallbacks.length === 0) return;

        return () => {
            cleanupCallbacks.forEach((cleanup) => cleanup());
            refs.forEach((ref) => {
                if (typeof ref === "function") {
                    if (!callbackRefsWithCleanup.has(ref)) ref(null);
                } else if (ref != null) {
                    ref.current = null;
                }
            });
        };
    };
};