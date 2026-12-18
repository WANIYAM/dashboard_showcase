import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "About us – Power BI",
  description:
    "PowerBI.pk is a leading training and consultancy firm specializing in Power BI and Excel, founded in 2015 by Mr. Irfan Bakaly (MVP).",
};

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4B4F58]">
      <Navbar />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 pt-12 pb-10">
        <h2 className="text-[28px] md:text-[30px] font-semibold text-[#3a3a3a] leading-[1.25] mb-6">
          About us
        </h2>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-12">
          <div className="lg:col-span-2 space-y-5 text-[14px] md:text-[15px] text-[#404040] leading-[1.6] bg-[#fdfdfd]">
            <p>
              PowerBI.pk is a leading training and consultancy firm that
              specializes in Power BI and Excel. Founded in 2015 by Mr. Irfan
              Bakaly, our company aims to develop and train professional Power
              BI experts to help businesses grow. Our team has worked with
              numerous companies on in-house and outsourced projects, always
              ensuring the security of our clients&apos; sensitive data. We take
              pride in training over 2900+ participants every year and are
              committed to reaching a new professional audience this year. Mr.
              Bakaly, our company&apos;s backbone, has successfully delivered
              numerous projects to national and international companies,
              including Financial and HR dashboards.
            </p>

            <p>
              Our company is headquartered in Karachi, Pakistan and has a team
              of 6 developers with the total of 14 employees working in
              PowerBI.pk. We are known for being pioneers in this industry,
              providing market-competitive charges, and having the most
              experienced trainer. We strive to ensure that our clients&apos;
              needs are met and that their expectations are exceeded. In
              addition, we believe in giving back to society and are committed
              to traing young professionals through CSR projects. Last year, we
              completed 12 CSR projects, and we hope to work on twice as many
              projects this year. Overall, PowerBi.pk is committed to provide
              excellent service, training, and consultancy to help businesses
              grow and succeed.
            </p>
          </div>

          <div className="lg:col-span-1 flex justify-center">
            <Image
              src="https://powerbi.pk/wp-content/uploads/2023/02/irfan-New.png"
              alt="Mr. Irfan Bakaly"
              width={1100}
              height={1080}
              priority
              className="w-full max-w-[380px] h-auto"
            />
          </div>
        </section>

        <section>
          <h2 className="text-[28px] md:text-[30px] font-semibold text-[#3a3a3a] leading-[1.25] mb-6">
            Trainer Profile
          </h2>

          <div className="space-y-4 text-[15px] text-[#4B4F58] leading-[1.65]">
            <p>
              Mr. Irfan Bakaly, who got Pakistan’s first Microsoft Most Valuable
              Professional (MVP) award in the Excel category, is also having 22+
              years of experience in the technology training field and served
              many institutions &amp; organizations of repute. He is motivated
              and enthusiastic by new challenges and tasks and takes an
              excellent approach to achieve success in all projects. He also
              likes to work on complex projects which have scope for learning
              and challenge. Apart from holding a bachelor’s degree in Computer
              Science, Microsoft Analyzing and Visualizing Data with Power BI,
              Microsoft Certificated Professional &amp; Microsoft Certified for
              Excel 2013. His courses contain both content &amp; delivery
              methodologies which enables participants to learn more in less
              time.
            </p>

            <p>
              His signature courses include Power BI including PowerPivot &amp;
              Power Query, Excel for Business Users, Excel Basic, Intermediate
              &amp; Advanced, Excel Data Analysis, Microsoft Access for Creating
              Database Applications, Dashboard Reporting using Excel, Excel
              Macros using VBA &amp; Presentation Skills in Business using
              Microsoft PowerPoint.
            </p>

            <p>
              He is also a YouTube celebrity with an active tutorial channel by
              the name of “Irfan Bakaly”. He has more than 525+ videos, most of
              which are getting thousands of views. His video tutorials have
              been widely shared on YouTube and other video tutorial websites by
              other users.
            </p>

            <p>
              He is the author of 6 DVD’s name, Mastering in Excel (Basic to
              Advanced), Financial Modeling using Excel &amp; Excel Dashboard,
              Microsoft Power BI &amp; Excel VBA Macros &amp; MS Office 2013.
            </p>

            <p>
              He has given training at various local organizations encompassing
              various industries, such as: Banking and Finance, Manufacturing,
              Hospitals, FMCG, IT and Education.
            </p>

            <p>
              It’s our pleasure to train over 8000+ professionals from the State
              Bank of Pakistan, Habib Bank Ltd, Telenor Micro Finance Bank,
              United Bank Ltd, National Bank of Pakistan, KPMG, Soneri Bank, NBP
              Funds, HBL Funds, Kompass, Habib Metropolitan Bank, Pak Oman
              Microfinance Bank Limited, Bank of Punjab, Martin Dow, Indus
              Pharma, ASPIN Pharma Pvt. Ltd., TPL Insurance, Karachi Electric,
              Orix Leasing Pakistan, Pakistan Refinery Limited, PARCO Pakistan,
              Pakistan Petroleum, Engro Foods, Descon Pakistan, PEPSICO
              Pakistan, FFBL, Telenor Pakistan, CMA CGM Pakistan (Pvt.) Limited,
              Hutchison Ports Pakistan, B. Braun, TCS, DHL, Childlife
              Foundation, FINCA Microfinance Bank Ltd, YKK Pakistan, DWP Group,
              PSI-Pakistan, Green Star Marketing Co, Marie Stopes Society, Sina
              Health, Education &amp; Welfare Trust, Adamjee Insurance, Habib
              University, House of Habib, Zong China Pakistan, Ufone Pakistan,
              Baitussalam Welfare Trust, Aga University Hospital, Aga Khan
              Grants and Review Board-Pakistan (AKGRB-P), Aga Khan Education
              Service Pakistan (AKES-P), Indus Hospital, Ziauddin Hospital, TATA
              Pakistan, Luck Textile, Dawood Hercules, Lakson Group, TouchPoint,
              Career Development Society, NISWA, KISWA, AISWO, ICS, CBES
              Alyabad.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
