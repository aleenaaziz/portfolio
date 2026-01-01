import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 text-white px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Get in <span className="text-sky-400">Touch</span>
        </h2>

        {submitted && (
          <p className="text-center text-green-400 mb-6">
            Thank you! Your message has been sent.
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 bg-slate-900/70 backdrop-blur-md p-8 rounded-xl shadow-lg border border-white/10"
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="px-4 py-3 rounded-lg bg-slate-800 text-white border border-white/20 focus:border-sky-400 focus:outline-none transition"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="px-4 py-3 rounded-lg bg-slate-800 text-white border border-white/20 focus:border-sky-400 focus:outline-none transition"
            required
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows="6"
            className="px-4 py-3 rounded-lg bg-slate-800 text-white border border-white/20 focus:border-sky-400 focus:outline-none transition resize-none"
            required
          />

          <button
            type="submit"
            className="px-6 py-3 bg-sky-400 text-black font-semibold rounded-lg hover:bg-sky-300 transition"
          >
            Send Message
          </button>
        </form>

        <p className="text-center text-slate-400 mt-6">
          Or reach me directly at:{" "}
          <a
            href="mailto:youremail@example.com"
            className="text-sky-400 hover:underline"
          >
            alinaaziz831@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
