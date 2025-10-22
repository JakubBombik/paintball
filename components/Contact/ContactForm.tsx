import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Dane formularza:', formData);
    alert('Wiadomość została "wysłana"! Sprawdź konsolę deweloperską.');
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div>
      <h2 className="text-3xl font-heading font-bold text-brand-light mb-6">Napisz do nas</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-brand-secondary-text mb-1">Imię i nazwisko</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full bg-brand-dark border border-gray-700 rounded-md py-2 px-3 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-primary transition"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brand-secondary-text mb-1">Adres e-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full bg-brand-dark border border-gray-700 rounded-md py-2 px-3 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-primary transition"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-brand-secondary-text mb-1">Numer telefonu</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full bg-brand-dark border border-gray-700 rounded-md py-2 px-3 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-primary transition"
          />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-brand-secondary-text mb-1">Temat</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full bg-brand-dark border border-gray-700 rounded-md py-2 px-3 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-primary transition"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-brand-secondary-text mb-1">Treść wiadomości</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full bg-brand-dark border border-gray-700 rounded-md py-2 px-3 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-primary transition"
          ></textarea>
        </div>
        <div>
          <button
            type="submit"
            className="w-full bg-brand-primary text-brand-dark font-bold py-3 px-4 rounded-md hover:bg-lime-400 transition-transform duration-300 transform hover:scale-105 uppercase"
          >
            Wyślij wiadomość
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;