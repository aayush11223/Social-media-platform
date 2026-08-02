import Navbar from "@/components/layout/Navbar";

export default function ProtectedLayout({ children }) {
    return (
        <>
            <Navbar />

            <main className="pt-16">
                {children}
            </main>
        </>
    );
}