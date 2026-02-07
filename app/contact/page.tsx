"use client";
import Link from "next/link";
import { FaHackerrank, FaGithub, FaEnvelope } from "react-icons/fa";
import { useState } from "react";
import PageWrapper from "../components/PageWrapper";
import constants from "../constants";

const iconComponents: { [key: string]: React.ElementType } = {
  FaHackerrank,
  FaGithub,
  FaEnvelope,
};

export default function ConnectMePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (honeypot) {
      // It's a bot
      return;
    }

    if (!name || !email || !message) {
      setStatus("Please fill out all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }


    setStatus("Sending...");

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus("Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("Failed to send message.");
      }
    } catch (error) {
      setStatus("Failed to send message.");
    }
  };

  return (
    <PageWrapper>
      <div className="w-full max-w-xl mx-auto">
        <h1 className="text-5xl font-bold mb-8 text-center">{constants.contactPageConfig.pageTitle}</h1>

        <div className="bg-gray-900 bg-opacity-80 rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-semibold mb-6 text-center">{constants.contactPageConfig.messageFormTitle}</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-300 text-sm font-bold mb-2">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="shadow appearance-none border border-gray-700 rounded w-full py-3 px-4 text-gray-100 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-800"
                placeholder="Your Name"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-300 text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="shadow appearance-none border border-gray-700 rounded w-full py-3 px-4 text-gray-100 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-800"
                placeholder="your@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-300 text-sm font-bold mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="shadow appearance-none border border-gray-700 rounded w-full py-3 px-4 text-gray-100 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-800"
                placeholder="Your message..."
                maxLength={500}
                required
              ></textarea>
            </div>
            {/* Honeypot field for bot prevention */}
            <div className="hidden">
              <label htmlFor="honeypot">Do not fill this out</label>
              <input
                type="text"
                id="honeypot"
                name="honeypot"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline transition-colors duration-200"
            >
              Send Message
            </button>
            {status && <p className="text-center mt-4">{status}</p>}
          </form>

          <div className="mt-12">
            <h2 className="text-3xl font-semibold mb-6 text-center">{constants.contactPageConfig.findMeOnTitle}</h2>
            <div className="flex justify-center space-x-8">
              {constants.contactPageConfig.socialLinks.map((link, index) => {
                const IconComponent = iconComponents[link.icon];
                return (
                  <Link key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">
                    {IconComponent && <IconComponent className="w-12 h-12" />}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

