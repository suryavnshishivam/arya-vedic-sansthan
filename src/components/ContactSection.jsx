import React, { useState } from "react";
import { CheckCircle2, MapPin, MessageCircle, Phone } from "lucide-react";

export default function ContactSection({ content }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    purpose: content.contact.purposes[0],
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `नमस्ते, मैं ${content.trustName} (शिवहर) के बारे में जानकारी प्राप्त करना चाहता/चाहती हूँ।`
  );

  return (
    <section id="contact" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-red-900">
          {content.contact.title}
        </h2>
        <p className="text-stone-600 text-sm sm:text-base mt-2">
          {content.contact.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Campus Info */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-100 text-red-800 rounded-xl">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900">
                  {content.contact.addressLabel}
                </h4>
                <p className="text-stone-600 text-sm mt-0.5">{content.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-orange-100 text-orange-800 rounded-xl">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900">
                  {content.contact.officePhoneLabel}
                </h4>
                <a
                  href={`tel:${content.primaryPhone}`}
                  className="text-red-800 font-bold text-base hover:underline"
                >
                  +91 {content.primaryPhone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-100 text-amber-800 rounded-xl">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900">
                  {content.contact.principalPhoneLabel}
                </h4>
                <a
                  href={`tel:${content.principalPhone}`}
                  className="text-red-800 font-bold text-base hover:underline"
                >
                  +91 {content.principalPhone}
                </a>
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/91${content.primaryPhone}?text=${whatsappText}`}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 px-6 rounded-xl shadow transition"
          >
            <MessageCircle className="w-5 h-5" />
            {content.contact.whatsappBtn}
          </a>
        </div>

        {/* Right: Static Inquiry Form */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-amber-200 shadow-sm">
          <h3 className="text-xl font-bold text-red-900 mb-5">
            {content.contact.formTitle}
          </h3>

          {submitted ? (
            <div className="bg-green-50 border border-green-300 text-green-900 p-6 rounded-xl text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
              <p className="font-semibold text-sm sm:text-base">
                {content.contact.successMsg}
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ ...formData, name: "", phone: "", message: "" });
                }}
                className="text-xs font-bold text-green-700 underline"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  required
                  placeholder={content.contact.namePlaceholder}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-orange-500 text-sm"
                />
              </div>
              <div>
                <input
                  type="tel"
                  required
                  placeholder={content.contact.phonePlaceholder}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-orange-500 text-sm"
                />
              </div>
              <div>
                <select
                  value={formData.purpose}
                  onChange={(e) =>
                    setFormData({ ...formData, purpose: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-orange-500 text-sm bg-white"
                >
                  {content.contact.purposes.map((p, i) => (
                    <option key={i} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <textarea
                  rows="3"
                  required
                  placeholder={content.contact.messagePlaceholder}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-orange-500 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-red-800 hover:bg-red-900 text-white font-bold py-3 rounded-xl shadow transition"
              >
                {content.contact.submitBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
