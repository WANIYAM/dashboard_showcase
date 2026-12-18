import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { downloadItems, downloadIconUrl } from "@/data/downloads";

export const metadata: Metadata = {
  title: "Download – Power BI",
  description:
    "Download free Power BI dashboard templates and interact with live reports on PowerBI.pk.",
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4B4F58]">
      <Navbar />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 pt-12 pb-14">
        <div className="mb-10">
          <p className="text-[16px] text-[#374151] leading-[1.65] font-normal">
            Looking to showcase your Power BI dashboard and get better
            responses? Look no further than PowerBI.pk! We welcome all new
            developers to share their dashboards on our website and connect with
            our community of data enthusiasts. By sharing your work on our
            platform, you&apos;ll gain exposure, receive valuable feedback, and
            reach a wider audience. So what are you waiting for? Contact us at{" "}
            <a
              href="mailto:info@powerbi.pk"
              className="text-[#0170B9] font-medium hover:underline"
            >
              info@powerbi.pk
            </a>{" "}
            and let&apos;s get started!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {downloadItems.map((item, idx) => (
            <div key={item.id} className="flex flex-col">
              <a
                href={item.powerBiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block mb-3 overflow-hidden hover:opacity-95 transition-opacity"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={613}
                  height={380}
                  priority={idx < 3}
                  className="w-full h-auto"
                />
              </a>

              <div className="flex items-center gap-3 mb-3">
                <a
                  href={item.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Download ${item.title}`}
                  className="w-[46px] shrink-0 hover:scale-105 transition-transform"
                >
                  <Image
                    src={downloadIconUrl}
                    alt="Download Icon"
                    width={205}
                    height={191}
                    className="w-full h-auto"
                  />
                </a>

                <a
                  href={item.powerBiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 hover:opacity-90 transition-opacity"
                >
                  <Image
                    src={item.buttonImage}
                    alt={`View ${item.title}`}
                    width={1024}
                    height={235}
                    className="w-full h-auto"
                  />
                </a>
              </div>

              {item.authorName && item.authorUrl && (
                <p className="text-[14px] text-[#4B4F58]">
                  Prepared by:{" "}
                  <a
                    href={item.authorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0170B9] hover:underline"
                  >
                    {item.authorName}
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
