// src/pages/Contact/Contact.tsx
import React, { useState } from 'react';
import styles from './Contact.module.scss';

const Contact: React.FC = () => {
  const [form, setForm] = useState({name:'', email:'', message:''});
  const onChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) => setForm({...form, [e.target.name]: e.target.value});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // simple mailto fallback - replace with real endpoint as needed
    window.location.href = `mailto:hello@wiee.com?subject=Work%20Inquiry%20from%20${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message + '\n\n' + form.email)}`;
  };

  return (
    <section className="section">
      <div className="container">
        <h2>Contact Us</h2>
        <p className={styles.lead}>Start a project or say hi — we typically respond within 24–48 hours.</p>

        <form className={styles.form} onSubmit={submit}>
          <input name="name" placeholder="Your name" value={form.name} onChange={onChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
          <textarea name="message" placeholder="Tell us about your project" value={form.message} onChange={onChange} rows={6} required />
          <button className={styles.submit} type="submit">Send message</button>
        </form>

        <div className={styles.info}>
          <div><strong>Phone</strong><br/>+91 92098 11387</div>
          <div><strong>Other</strong><br/>+91 00000 00000</div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
