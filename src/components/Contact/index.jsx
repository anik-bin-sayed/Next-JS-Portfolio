"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import SocialIcons from "../ui/SocialIcons";

const initialState = {
  name: "",
  email: "",
  message: "",
};

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "anikhossen3422@gmail.com",
    href: "mailto:anikhossen3422@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1616-176409",
    href: "tel:+8801616176409",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bangladesh — open to remote",
    href: null,
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Usually within 24 hours",
    href: null,
  },
];

const ContactSection = () => {
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const formSpareUrl = `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_KEY}`;

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setError(validationErrors);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(formSpareUrl, {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (res.ok) {
        setSuccess("Message sent successfully!");
        setFormData(initialState);
        setError({});
      } else {
        setSuccess("");
        setError({ form: "Failed to send message!" });
      }
    } catch (err) {
      setError({ form: "Something went wrong!" });
    }

    setLoading(false);
  };

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess("");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const inputClasses =
    "w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted/60 transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20";

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_55%_50%_at_50%_0%,#000,transparent)]" />
        <div className="absolute -top-32 right-[-10%] h-[26rem] w-[26rem] rounded-full bg-accent/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 sm:pt-36 lg:pb-28 lg:pt-40">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel index="01">Contact</SectionLabel>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.03] tracking-[-0.04em] text-cream sm:text-5xl lg:text-[3.5rem]">
                Let&apos;s discuss{" "}
                <span className="font-display font-normal italic text-accent">
                  your project.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Have an idea, a question or a role in mind? I&apos;m open to
                freelance work, collaborations and exciting new projects.
                Drop a message — I&apos;ll get back to you soon.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <dl className="mt-10 border-y border-line">
                {contactDetails.map(
                  ({ icon: Icon, label, value, href }) => (
                    <div
                      key={label}
                      className="flex items-center gap-4 border-b border-line py-4 last:border-b-0"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-wash text-accent">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                          {label}
                        </dt>
                        <dd className="mt-0.5 text-sm text-cream">
                          {href ? (
                            <a
                              href={href}
                              className="transition-colors hover:text-accent"
                            >
                              {value}
                            </a>
                          ) : (
                            value
                          )}
                        </dd>
                      </div>
                    </div>
                  ),
                )}
              </dl>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  Find me online
                </p>
                <div className="mt-3">
                  <SocialIcons />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <div className="relative rounded-[2rem] border border-line bg-ink-800 p-6 shadow-[0_40px_100px_-60px_var(--shadow-color)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
                <div>
                  <h2 className="text-lg font-medium text-cream">
                    Send a message
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">
                    Your details stay private.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2.5 py-1 text-[11px] text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  Available
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(error.name)}
                    className={inputClasses}
                    placeholder="Your name"
                  />
                  {error.name && (
                    <p className="mt-1.5 text-xs text-danger">{error.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted"
                  >
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(error.email)}
                    className={inputClasses}
                    placeholder="you@example.com"
                  />
                  {error.email && (
                    <p className="mt-1.5 text-xs text-danger">{error.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(error.message)}
                    className={`${inputClasses} resize-none`}
                    placeholder="Tell me about your project..."
                  />
                  {error.message && (
                    <p className="mt-1.5 text-xs text-danger">
                      {error.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-solid px-6 py-3.5 text-sm font-semibold text-on-accent transition-all duration-300 hover:bg-accent-hover active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                {error.form && (
                  <p className="text-xs text-danger">{error.form}</p>
                )}

                {success && (
                  <p className="flex items-center gap-2 rounded-xl border border-success/25 bg-success/10 px-4 py-3 text-xs text-success">
                    <Check className="h-4 w-4" />
                    {success}
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
