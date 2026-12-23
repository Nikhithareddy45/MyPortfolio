
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

interface ContactData {
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  portfolio: string;
}

interface PortfolioResponse {
  success: boolean;
  data?: {
    contact: ContactData;
  };
}

export default function Contact() {
  const [contact, setContact] = useState<ContactData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContact() {
      try {
        const response = await fetch("/api/portfolio");

        if (!response.ok) {
          throw new Error("Unable to load contact details");
        }

        const result: PortfolioResponse = await response.json();

        if (result.success && result.data) {
          setContact(result.data.contact);
        }
      } catch (error) {
        console.error("Contact loading failed:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchContact();
  }, []);

  const contactItems = contact
    ? [
        {
          label: "Email",
          value: contact.email,
          href: `mailto:${contact.email}`,
          icon: Mail,
        },
        {
          label: "Phone",
          value: contact.phone,
          href: `tel:${contact.phone}`,
          icon: Phone,
        },
        {
          label: "LinkedIn",
          value: "Connect with me",
          href: contact.linkedin,
          icon: Linkedin,
        },
        {
          label: "GitHub",
          value: "Explore my repositories",
          href: contact.github,
          icon: Github,
        },
      ].filter((item) => item.href && item.value)
    : [];

  return (
    <section
      id="contact"
      className="w-full px-5 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
          Get In Touch
        </p>

        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-5xl">
          Let&apos;s Connect.
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-300">
          Have an opportunity, an interesting project, or just want to
          connect? Feel free to reach out. I&apos;d be happy to hear from you.
        </p>

        {loading ? (
          <p className="mt-10 animate-pulse text-gray-500">
            Loading contact details...
          </p>
        ) : contactItems.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">

            {contactItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    target={
                      item.label === "LinkedIn" || item.label === "GitHub"
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.label === "LinkedIn" || item.label === "GitHub"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex h-full items-center justify-between gap-4 border border-white/50 bg-white/40 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/30"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {item.label}
                        </p>

                        <p className="mt-1 truncate text-sm text-gray-500 dark:text-gray-400">
                          {item.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="shrink-0 text-gray-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-600"
                    />
                  </Link>
                </motion.div>
              );
            })}

          </div>
        ) : (
          <p className="mt-10 text-gray-500">
            Contact details are currently unavailable.
          </p>
        )}

        <div className="mt-16 border-t border-gray-200/70 pt-6 text-center dark:border-white/10">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Designed & developed by{" "}
            <span className="font-semibold text-cyan-600 dark:text-cyan-400">
              Nikhitha Reddy
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}
