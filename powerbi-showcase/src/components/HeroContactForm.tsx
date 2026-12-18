"use client";

import { useState } from "react";

export default function HeroContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requirement: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", requirement: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch"
      >
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="px-3.5 py-2.5 bg-white text-[#3a3a3a] rounded-[2px] text-[14px] outline-none"
        />
        <input
          type="email"
          required
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="px-3.5 py-2.5 bg-white text-[#3a3a3a] rounded-[2px] text-[14px] outline-none"
        />
        <input
          type="tel"
          required
          placeholder="Mobile Number"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="px-3.5 py-2.5 bg-white text-[#3a3a3a] rounded-[2px] text-[14px] outline-none"
        />
        <input
          type="text"
          placeholder="Requirement"
          value={formData.requirement}
          onChange={(e) =>
            setFormData({ ...formData, requirement: e.target.value })
          }
          className="px-3.5 py-2.5 bg-white text-[#3a3a3a] rounded-[2px] text-[14px] outline-none"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="bg-[#0170B9] border border-white/40 hover:bg-[#3a3a3a] text-white font-medium py-2.5 px-6 rounded-[2px] transition-colors cursor-pointer disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Send"}
        </button>
      </form>

      {status === "success" && (
        <p className="mt-3 text-sm text-green-200 font-medium">
          Thank you! Our team will contact you within 12 hours.
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 text-sm text-red-200 font-medium">
          Something went wrong. Please try again.
        </p>
      )}
    </div>
  );
}
