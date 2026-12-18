import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function VideosPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 py-12">
        <h1 className="text-3xl font-semibold text-[#3a3a3a] mb-4">Videos</h1>
        <p className="text-[#4B4F58] leading-relaxed">
          Embed your Power BI tutorial/demo videos here.
        </p>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
