import { useState } from "react";

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks for your message, ${form.name}!`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div>
      <h2>Contact Us</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "30px", maxWidth: "500px", margin: "0 auto" }}
      >
        <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Your Email" value={form.email} onChange={handleChange} />
        <textarea name="message" placeholder="Your Message" value={form.message} onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ContactPage;
