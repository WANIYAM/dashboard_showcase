import Image from "next/image";
import { DashboardItem } from "@/data/dashboards";

export function SingleShowcaseRow({ item }: { item: DashboardItem }) {
  return (
    <section className="py-8">
      <h2 className="text-[25px] md:text-[30px] font-semibold text-[#3a3a3a] leading-[1.25] mb-6">
        {item.title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <a
            href={item.powerBiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={1024}
              height={635}
              className="w-full h-auto hover:opacity-95 transition-opacity"
            />
          </a>
        </div>

        <div className="text-[15px] text-[#4B4F58] leading-[1.65] space-y-1">
          {item.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="mt-10 border-t border-[#E5E5E5]" />
    </section>
  );
}

export function TwoColumnShowcaseRow({
  pair,
}: {
  pair: [DashboardItem, DashboardItem];
}) {
  return (
    <section className="py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {pair.map((item) => (
          <div key={item.id} className="flex flex-col">
            <h2 className="text-[25px] md:text-[30px] font-semibold text-[#3a3a3a] leading-[1.25] mb-5">
              {item.title}
            </h2>

            <a
              href={item.powerBiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block mb-5 overflow-hidden rounded-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={1024}
                height={597}
                className="w-full h-auto hover:opacity-95 transition-opacity"
              />
            </a>

            <div className="text-[15px] text-[#4B4F58] leading-[1.65] space-y-2">
              {item.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-[#E5E5E5]" />
    </section>
  );
}
