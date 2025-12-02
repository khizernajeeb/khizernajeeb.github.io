"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        setSubmitStatus({
          type: "error",
          message: "Please enter a valid email address.",
        });
        setIsSubmitting(false);
        return;
      }

      // Formspree endpoint - Replace with your Formspree form ID
      // Get it from: https://formspree.io (free, 50 submissions/month)
      // Format: https://formspree.io/f/YOUR_FORM_ID
      const FORMSPREE_ENDPOINT =
        process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
        "https://formspree.io/f/xgvgkjej";

      const formspreeEndpoint = FORMSPREE_ENDPOINT;

      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio Contact: ${formData.name.trim()}`,
        }),
      });

      // Handle Formspree responses
      // Formspree returns 200 OK for successful submissions
      if (response.ok) {
        const data = await response.json().catch(() => ({}));

        // Check if there are any errors in the response
        if (data.errors && data.errors.length > 0) {
          setSubmitStatus({
            type: "error",
            message: data.errors
              .map((err: { message: string }) => err.message)
              .join(", "),
          });
        } else {
          // Success - show message at bottom of form
          setSubmitStatus({
            type: "success",
            message: "Thank you for your message! I will get back to you soon.",
          });
          setFormData({ name: "", email: "", message: "" });
        }
      } else {
        // Handle error responses
        try {
          const data = await response.json();
          setSubmitStatus({
            type: "error",
            message: data.error || "Something went wrong. Please try again.",
          });
        } catch {
          setSubmitStatus({
            type: "error",
            message: "Failed to send message. Please try again later.",
          });
        }
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message:
          "Failed to send message. Please contact me directly at khizernajeeb@gmail.com",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
            Get In Touch
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from
            you.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-white p-8 rounded-lg border border-slate-200 shadow-sm"
            action="https://formspree.io/f/xgvgkjej"
            method="POST"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-slate-700 mb-2 font-medium text-sm"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-slate-700 mb-2 font-medium text-sm"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-slate-700 mb-2 font-medium text-sm"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200 resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-3 bg-primary text-white rounded-md hover:bg-blue-800 transition-colors duration-200 font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>

            {/* Success/Error Message - Shown at bottom of form */}
            {submitStatus.type && (
              <div
                className={`mt-4 p-4 rounded-md animate-fade-in-up ${
                  submitStatus.type === "success"
                    ? "bg-green-50 text-green-800 border border-green-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
                role="alert"
              >
                <div className="flex items-start gap-3">
                  {submitStatus.type === "success" ? (
                    <svg
                      className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  )}
                  <p className="text-sm font-medium">{submitStatus.message}</p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
