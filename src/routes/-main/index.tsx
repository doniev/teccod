import type { PropsWithChildren } from "react"

export default function MainLayout({ children }: PropsWithChildren) {
    return (
        <>
            <div className="flex flex-col h-screen overflow-auto scroll-smooth w-full">
                <nav className="w-full sticky top-0 left-0 z-50 bg-background shadow-md">
                    <div className="max-w-360 mx-auto px-4"></div>
                </nav>
                <main className="border-y border-border flex-1">
                    <div className="max-w-360 mx-auto p-4 pb-[10%] relative">
                        {children}
                    </div>
                </main>
            </div>
        </>
    )
}
