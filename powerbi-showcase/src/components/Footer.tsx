"use client";

import { useState } from "react";
import Image from "next/image";

export default function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Submission failed");

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer id="colophon" role="contentinfo" className="mt-8">
      <div className="bg-[#f5f5f5] py-12">
        <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="bg-gradient-to-br from-[#0170B9] to-[#024d82] p-8 md:p-10 rounded-md text-white shadow-sm">
            <h2 className="text-[28px] md:text-[30px] font-semibold leading-[1.25] mb-4">
              Let&apos;s discuss your aspirations.
            </h2>

            <p className="text-[15px] leading-[1.6] text-white/90 mb-6">
              Do you have any business concepts? Let&apos;s chat about them. Our
              clients delegate their software development requirements to our
              team because we have a proven history of delivering top-notch
              solutions tailored to their specific needs. Fill out the form
              below to give us additional insights so we can assist you
              promptly!
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Enter Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white text-[#3a3a3a] rounded-[2px] text-[15px] outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <input
                  type="email"
                  required
                  placeholder="Enter Business Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white text-[#3a3a3a] rounded-[2px] text-[15px] outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Enter Mobile Number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white text-[#3a3a3a] rounded-[2px] text-[15px] outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <textarea
                  rows={4}
                  placeholder="Message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white text-[#3a3a3a] rounded-[2px] text-[15px] outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="bg-[#0170B9] border border-white/40 hover:bg-[#3a3a3a] text-white font-medium px-[30px] py-[14px] rounded-[2px] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : "Submit"}
                </button>
              </div>

              {status === "success" && (
                <p className="text-sm text-green-200 font-medium">
                  Thanks for reaching out! We will get back to you shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-200 font-medium">
                  Could not send your message. Please try again.
                </p>
              )}
            </form>
          </div>

          <div className="flex justify-center items-center">
            <Image
              src="https://powerbi.pk/wp-content/uploads/2023/02/bottom-phone.png"
              alt="Contact Phone Graphic"
              width={967}
              height={927}
              className="w-full max-w-[480px] h-auto"
            />
          </div>
        </div>
      </div>

      <div className="bg-[#eeeeee] py-5 px-4 text-center">
        <h2 className="text-[16px] md:text-[18px] font-semibold text-[#3a3a3a]">
          Copyright ©2023 Developed by PowerBI.PK
        </h2>
      </div>
    </footer>
  );
}
