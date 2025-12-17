import type { ReactNode } from "react";

type ProviderProps = {
    children: ReactNode;
};

/**
 * App-level providers
 * Add context providers, query clients, store providers here
 */
export function AppProvider({ children }: ProviderProps) {
    return <>{children}</>;
}

