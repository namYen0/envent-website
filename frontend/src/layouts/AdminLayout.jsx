import Header from "@components/Header";
import Footer from "@components/Footer";
import Home from "@pages/admin/Home";
import bgImage from "@images/background/bg-jinx.jpg";

export default function UserLayout() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow relative">
                <div className="fixed inset-0 -z-10 h-full w-full">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url(${bgImage})`,
                            backgroundSize: "100% auto",
                            backgroundPosition: "center top",
                            backgroundAttachment: "fixed",
                            height: "100vh",
                        }}
                    />
                </div>
                <div className="pt-[10px]">
                    <Home />
                </div>
            </main>
            <Footer />
        </div>
    );
}
