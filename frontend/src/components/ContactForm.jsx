import { useState } from "react";
import axios from "axios";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [response, setResponse] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/contact", form);
      setResponse(res.data.message);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setResponse("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="mt-16 max-w-xl w-full mx-auto">
      {response && <p className="mb-2 text-green-600">{response}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          className="p-2 border rounded h-32"
          required
        />
        <button type="submit" className="bg-amber-500 text-white py-2 rounded hover:bg-amber-600">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
