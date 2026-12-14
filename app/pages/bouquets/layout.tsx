interface ServicesAboutLayoutProps {
    children: React.ReactNode;
}

import FlowerList from "@/components/FlowerList";

const Serviceslayout = ({ children }: ServicesAboutLayoutProps) => {
    return (
        <main className="p-8">
            <h1 className="mb-6 text-5xl flex justify-center">Bouquets</h1>
            {children}
        </main>
    )
}

export default Serviceslayout