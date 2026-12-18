import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import HeroContactForm from "@/components/HeroContactForm";
import {
  DashboardCarousel,
  ClientLogosCarousel,
} from "@/components/HomeCarousels";
import {
  whyPowerBiFeatures,
  consultingServices,
  solutionPillars,
  blogPosts,
} from "@/data/homeData";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4B4F58]">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION + INLINE CONTACT STRIP */}
        <section className="bg-gradient-to-br from-[#072b54] via-[#01528a] to-[#0170B9] text-white py-12 md:py-16">
          <div className="max-w-[1200px] mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              {/* Left Text */}
              <div>
                <Image
                  src="https://powerbi.pk/wp-content/uploads/2023/02/pbi-powerbi-logo-1.png"
                  alt="Microsoft Power BI Services"
                  width={260}
                  height={65}
                  priority
                  className="h-[65px] w-auto"
                />

                <h1 className="mt-5 mb-3 text-[26px] md:text-[30px] font-medium leading-[1.2] text-white">
                  Business Analysis Platform by Power BI for Interactive Data
                  Representation and Forecasting
                </h1>

                <p className="mb-5 text-[16px] leading-[1.6] text-white/90">
                  Create impactful and eye-catching visualizations for Business
                  Analysis within your organization to forecast future
                  decisions. Our Power BI dashboard services adopt a narrative
                  approach to effectively convey data-driven insights and
                  concepts and guarantee an engaging digital story.
                </p>

                <p className="mb-5 text-[16px] leading-[1.6] text-white/90">
                  Powerbi.pk delivers comprehensive Power BI consulting services
                  to assist businesses to make sense of their discrete data sets
                  derived from various sources. Mr. Irfan Bakaly aims to churn
                  data into smart chunks of information that businesses can
                  analyze and segregate. Backed by Business Intelligence
                  reporting tools, these data sets are visually presented
                  through graphs and statistics to enable top leaders to arrive
                  at decisions without any ambiguity!
                </p>
              </div>

              {/* Right Dashboard Preview */}
              <div className="flex justify-center">
                <Image
                  src="https://powerbi.pk/wp-content/uploads/2023/02/dashboard-1024x638.png"
                  alt="Power BI Dashboard Preview"
                  width={1024}
                  height={638}
                  priority
                  className="w-full h-auto rounded shadow-lg"
                />
              </div>
            </div>

            {/* Inline Contact Bar */}
            <div className="mt-10 pt-4">
              <h2 className="text-[22px] md:text-[26px] font-normal text-white mb-4">
                <strong className="font-bold">Contact Us. </strong>
                12 hours, that&apos;s all it will take you to figure out the
                benefits of working with us!
              </h2>
              <HeroContactForm />
            </div>
          </div>
        </section>

        {/* 2. WHY DO WE NEED POWERBI SOLUTIONS? */}
        <section className="py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left 6 Icon Boxes (2 columns x 3 rows) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
              {whyPowerBiFeatures.map((item) => (
                <div key={item.title} className="flex flex-col items-start">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={72}
                    height={72}
                    className="w-[72px] h-[72px] mb-3"
                  />
                  <h3 className="text-[19px] font-semibold text-[#3a3a3a] leading-[1.3] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#4B4F58] leading-[1.6]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Heading + Illustration */}
            <div className="flex flex-col items-center lg:items-start">
              <h2 className="text-[28px] md:text-[32px] font-semibold text-[#3a3a3a] mb-6 text-center lg:text-left">
                Why do we need PowerBI Solutions?
              </h2>
              <Image
                src="https://powerbi.pk/wp-content/uploads/2023/02/man-768x754.png"
                alt="Why Power BI Solutions"
                width={768}
                height={754}
                className="w-full max-w-[500px] h-auto"
              />
            </div>
          </div>
        </section>

        {/* 3. FULL SPECTRUM OF POWER BI CONSULTING SERVICES */}
        <section className="py-14 bg-[#f5f5f5]">
          <div className="max-w-[1200px] mx-auto px-4">
            {/* Header Row with Divider */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
              <div className="hidden md:flex items-center">
                <div className="w-full border-t border-[#d4d4d4]" />
              </div>
              <div>
                <h2 className="text-[28px] md:text-[30px] font-semibold text-[#3a3a3a] leading-[1.25]">
                  Full Spectrum of Power BI Consulting Services
                </h2>
              </div>
            </div>

            {/* 6 Consulting Service Cards (3x2 grid) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {consultingServices.map((service) => (
                <div
                  key={service.title}
                  className="bg-white p-6 rounded shadow-sm flex items-start gap-4"
                >
                  <Image
                    src={service.icon}
                    alt={service.title}
                    width={72}
                    height={72}
                    className="w-[60px] h-[60px] shrink-0"
                  />
                  <div>
                    <h3 className="text-[18px] font-semibold text-[#3a3a3a] leading-[1.3] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[14px] text-[#4B4F58] leading-[1.6]">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. LEAD TRAINER SECTION (IRFAN BAKALY MVP) */}
        <section className="py-14 bg-[#fafafa]">
          <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left Bio + CTA */}
            <div>
              <h2 className="text-[28px] md:text-[32px] font-semibold text-[#3a3a3a] leading-[1.25] mb-5">
                Become a Power BI Pro!
                <br />
                with our lead trainer
                <br />
                Irfan Bakaly (MVP)
              </h2>

              <p className="text-[15px] text-[#4B4F58] leading-[1.7] mb-7">
                Mr. Irfan Bakaly, who got Pakistan’s first{" "}
                <strong>Microsoft Most Valuable Professional (MVP) award</strong>{" "}
                in the Excel category, is also having 24+ years of experience in
                the technology training field and served many institutions &amp;
                organizations of repute. He is motivated and enthusiastic by new
                challenges and tasks and takes an excellent approach to achieve
                success in all projects. He also likes to work on complex
                projects which have scope for learning and challenge. Apart from
                holding a bachelor’s degree in Computer Science, Microsoft
                Analyzing and Visualizing Data with Power BI, Microsoft
                Certificated Professional &amp; Microsoft Certified for Excel
                2013. His courses contain both content &amp; delivery
                methodologies which enables participants to learn more in less
                time.
              </p>

              <div className="text-center">
                <Link
                  href="/powerbivideos"
                  className="inline-block bg-[#0170B9] hover:bg-[#3a3a3a] text-white text-[14px] font-medium px-7 py-3.5 rounded-[2px] transition-colors"
                >
                  GET STARTED WITH OUR FREE TUTORIALS
                </Link>
              </div>
            </div>

            {/* Right Trainer Image */}
            <div className="flex justify-center">
              <Image
                src="https://powerbi.pk/wp-content/uploads/2023/02/irfan-New-768x754.png"
                alt="Irfan Bakaly (MVP)"
                width={768}
                height={754}
                className="w-full max-w-[480px] h-auto"
              />
            </div>
          </div>
        </section>

        {/* 5. IN-HOUSE / OUTSOURCING / TRAININGS */}
        <section className="py-14 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutionPillars.map((pillar) => (
              <div key={pillar.title}>
                <h2 className="text-[24px] md:text-[26px] font-semibold text-[#3a3a3a] mb-4">
                  {pillar.title}
                </h2>
                <div className="flex items-start gap-4">
                  <Image
                    src={pillar.icon}
                    alt={pillar.title}
                    width={72}
                    height={72}
                    className="w-[60px] h-[60px] shrink-0"
                  />
                  <p className="text-[14px] text-[#4B4F58] leading-[1.6]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. FULL-WIDTH DASHBOARD CAROUSEL (25 SLIDES) */}
        <DashboardCarousel />

        {/* 7. EXPLORE OUR BLOGS */}
        <section className="py-14 bg-[#f5f5f5]">
          <div className="max-w-[1200px] mx-auto px-4">
            <h2 className="text-[28px] md:text-[30px] font-semibold text-[#3a3a3a] mb-8">
              Explore Our Blogs
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.title}
                  className="bg-white p-7 rounded shadow-md hover:shadow-lg transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-[20px] font-semibold text-[#3a3a3a] mb-3 leading-[1.3]">
                      <a
                        href={post.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#0170B9]"
                      >
                        {post.title}
                      </a>
                    </h3>
                    <p className="text-[14px] text-[#4B4F58] leading-[1.6] mb-5">
                      {post.excerpt}
                    </p>
                  </div>

                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] font-semibold text-[#0170B9] hover:text-[#3a3a3a]"
                  >
                    Read More »
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FULL-WIDTH CLIENT LOGOS CAROUSEL (18 LOGOS) */}
        <ClientLogosCarousel />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}