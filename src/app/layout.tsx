import type { ReactNode } from "react";

type LayoutProps = {
    children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-8">
            <header className="text-center mb-8">
                <h1 className="text-5xl mb-2">Spec-Driven Boilerplate</h1>
                <p className="text-xl text-gray-500">A modern React + Vite + TypeScript starter template</p>
            </header>
            <main className="text-center">{children}</main>
        </div>
    );
}

