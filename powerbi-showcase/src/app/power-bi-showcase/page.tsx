import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  SingleShowcaseRow,
  TwoColumnShowcaseRow,
} from "@/components/ShowcaseCards";
import { singleColumnDashboards, twoColumnPairs } from "@/data/dashboards";

export default function PowerBIShowcasePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4B4F58]">
      <Navbar />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 pt-12 pb-6">
        <h2 className="text-[28px] md:text-[30px] font-semibold text-[#3a3a3a] leading-[1.25] mb-6">
          POWER BI SHOWCASE
        </h2>

        <div className="space-y-4 text-[15px] leading-[1.6] mb-8">
          <p>
            Business intelligence (BI) solutions are designed to help businesses
            make informed decisions by providing them with data insights and
            analysis. One such BI solution is Power BI, developed by Microsoft.
            Power BI is a cloud-based platform that allows businesses to connect
            to, analyze, and visualize data from various sources, including
            spreadsheets, databases, and cloud applications.
          </p>
          <p>
            One of the key features of Power BI is its data visualization
            capabilities. It offers a range of charts, graphs, and other visual
            tools to help businesses visualize and interpret data in a
            meaningful way. For example, businesses can use Power BI to create
            dashboards that display key performance indicators (KPIs) and other
            important metrics in real-time, enabling them to make quick and
            informed decisions.
          </p>
          <p>
            Power BI also offers a range of data integration and analysis tools
            that allow businesses to connect to and analyze data from multiple
            sources. For example, businesses can use Power BI to pull data from
            Excel spreadsheets, SQL databases, and cloud-based applications like
            Salesforce and Google Analytics. This allows businesses to get a
            holistic view of their data and understand how different data sets
            are related to each other.
          </p>
        </div>

        <div className="mb-8">
          <Image
            src="https://powerbi.pk/wp-content/uploads/2023/03/Power_BI-Showcase-1024x381.jpg"
            alt="Power BI Showcase"
            width={1024}
            height={381}
            priority
            className="w-full h-auto"
          />
        </div>

        <h2 className="text-[25px] md:text-[30px] font-semibold text-[#3a3a3a] leading-[1.25] mb-3">
          Need to discover the right BI solution for your business data?
        </h2>
        <h4 className="text-[18px] md:text-[20px] font-semibold text-[#3a3a3a] leading-[1.2] mb-6">
          Live Interaction - Click on any image below to interact with the
          solutions
        </h4>

        <div className="space-y-4 text-[15px] leading-[1.6] pb-10 border-b border-[#E5E5E5]">
          <p>
            Power BI also offers a range of collaboration tools that allow
            businesses to share data and insights with team members and
            stakeholders. For example, businesses can use Power BI to create
            reports and dashboards that can be accessed by multiple users and
            shared via email or social media. This allows businesses to easily
            share data insights with team members and stakeholders, enabling them
            to make informed decisions together.
          </p>
          <p>
            In addition to its powerful data visualization and analysis tools,
            Power BI also offers a range of security features to ensure that
            data is kept safe and secure. For example, businesses can use Power
            BI to set access controls and permissions, ensuring that only
            authorized users can access data and insights.
          </p>
          <p>
            Overall, Power BI is a powerful business intelligence solution that
            allows businesses to connect to, analyze, and visualize data from
            multiple sources, enabling them to make informed decisions and
            drive business growth. Whether you are a small business looking to
            analyze data from a few sources or a large enterprise with complex
            data needs, Power BI can help you make sense of your data and drive
            business success.
          </p>
        </div>

        {singleColumnDashboards.map((item) => (
          <SingleShowcaseRow key={item.id} item={item} />
        ))}

        {twoColumnPairs.map((pair, idx) => (
          <TwoColumnShowcaseRow key={idx} pair={pair} />
        ))}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
