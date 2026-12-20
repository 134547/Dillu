import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Github,
  Globe,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { ContactForm } from '../components/ContactForm';
import { SectionHeader } from '../components/SectionHeader';
import { PageMeta } from '../components/PageMeta';

const CONTACT_PURPOSES = [
  {
    title: 'Website Development',
    description: 'For website ideas, web development projects, and digital platforms.',
  },
  {
    title: 'Educational Projects',
    description: 'For school portals, educational management systems, and institutional projects.',
  },
  {
    title: 'Technology & AI',
    description: 'For AI tools, technology discussions, and creative digital solutions.',
  },
  {
    title: 'Collaboration',
    description: 'For teamwork, creative ideas, and meaningful projects.',
  },
  {
    title: 'General Communication',
    description: 'For questions, suggestions, and professional conversations.',
  },
];

const FAQS = [
  {
    question: 'Can I contact you for a website project?',
    answer:
      'Yes, you can contact me to discuss website ideas, digital projects, and possible collaboration.',
  },
  {
    question: 'Can I contact you for educational platform ideas?',
    answer:
      'Yes, I am interested in educational websites, school management platforms, and institutional digital solutions.',
  },
  {
    question: 'How can I reach you?',
    answer: 'You can contact me via phone call, WhatsApp, email, GitHub, or Instagram.',
  },
  {
    question: 'Can I collaborate with you?',
    answer:
      'I am interested in meaningful collaboration, learning opportunities, and creative projects.',
  },
];

export function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const showWhatsapp =
    personalInfo.contact.whatsapp.enabled && Boolean(personalInfo.contact.whatsapp.url);

  const scrollToForm = () => {
    document.getElementById('contact-form-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div>
      <PageMeta
        title="Let's Connect"
        description="Contact Dilshad Ansari via phone, WhatsApp, email, GitHub, or Instagram for project discussions, educational platform ideas, and meaningful collaboration."
      />

      {/* Hero */}
      <section className="border-b border-emerald-900/40 bg-gradient-to-b from-[#07130C]/70 to-[#030705]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <p className="text-sm font-medium text-[#34D399]">Get in Touch</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Let’s Connect
          </h1>
          <p className="mt-2.5 sm:mt-3 text-base sm:text-lg text-slate-300">
            Have an Idea, Project, or Opportunity? Let’s Talk.
          </p>
          <p className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#94A3B8]">
            Thank you for visiting my portfolio. I am always interested in learning, sharing ideas,
            exploring new opportunities, and collaborating on meaningful projects. Feel free to
            reach out.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        <SectionHeader kicker="Direct Channels" title="Connect With Me" />

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Phone */}
          <article className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#07130C]/70 p-6">
            <div>
              <Phone className="h-5 w-5 text-[#34D399]" />
              <h2 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                Phone Number
              </h2>
              <p className="mt-1 text-sm text-[#34D399] tabular-nums">
                {personalInfo.contact.phone}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Call me directly to discuss projects, collaborations, or inquiries.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-emerald-900/40">
              <a
                href={personalInfo.contact.phoneHref}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] hover:text-[#34D399] transition-colors"
              >
                <span>Call Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          {/* WhatsApp */}
          {showWhatsapp && (
            <article className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#07130C]/70 p-6">
              <div>
                <MessageCircle className="h-5 w-5 text-[#34D399]" />
                <h2 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                  WhatsApp
                </h2>
                <p className="mt-1 text-sm text-[#34D399] tabular-nums">
                  {personalInfo.contact.whatsapp.number}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  Message me on WhatsApp using the same number for quick communication.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-emerald-900/40">
                <a
                  href={personalInfo.contact.whatsapp.url as string}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] hover:text-[#34D399] transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          )}

          {/* Email */}
          <article className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#07130C]/70 p-6">
            <div>
              <Mail className="h-5 w-5 text-[#34D399]" />
              <h2 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                Email Addresses
              </h2>
              <div className="mt-1 space-y-1">
                <p className="text-sm text-[#34D399] break-all">
                  {personalInfo.contact.email}
                </p>
                <p className="text-sm text-emerald-300/80 break-all">
                  {personalInfo.contact.secondaryEmail}
                </p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Send me an email for questions, collaboration, or professional communication.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-emerald-900/40">
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] hover:text-[#34D399] transition-colors"
              >
                <span>Primary Email</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${personalInfo.contact.secondaryEmail}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#94A3B8] hover:text-[#34D399] transition-colors"
              >
                <span>Secondary</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          {/* Personal Portfolio */}
          <article className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#07130C]/70 p-6">
            <div>
              <Globe className="h-5 w-5 text-[#34D399]" />
              <h2 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                Personal Portfolio
              </h2>
              <p className="mt-1 text-sm text-[#34D399] break-all">
                dillubhai.vercel.app
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Visit my personal portfolio website showcasing projects, skills, and education.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-emerald-900/40">
              <a
                href={personalInfo.contact.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] hover:text-[#34D399] transition-colors"
              >
                <span>Visit Website</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          {/* GitHub */}
          <article className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#07130C]/70 p-6">
            <div>
              <Github className="h-5 w-5 text-[#34D399]" />
              <h2 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                GitHub Profile
              </h2>
              <p className="mt-1 text-sm text-[#34D399] tabular-nums">
                {personalInfo.contact.githubUsername}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Explore my repositories, coding activities, and development projects.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-emerald-900/40">
              <a
                href={personalInfo.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] hover:text-[#34D399] transition-colors"
              >
                <span>Visit GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          {/* Instagram */}
          <article className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#07130C]/70 p-6">
            <div>
              <Instagram className="h-5 w-5 text-[#34D399]" />
              <h2 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                Instagram
              </h2>
              <p className="mt-1 text-sm text-[#34D399]">
                {personalInfo.contact.instagramHandle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Connect with me on Instagram and follow my activities.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-emerald-900/40">
              <a
                href={personalInfo.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] hover:text-[#34D399] transition-colors"
              >
                <span>Visit Instagram</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Contact Form & Availability */}
      <section
        id="contact-form-section"
        className="scroll-mt-20 border-y border-emerald-900/40 bg-[#07130C]/35"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-8">
              <SectionHeader
                kicker="Message"
                title="Send Me a Message"
                description="Have something in mind? Write your message below."
              />

              <div className="rounded-2xl border border-emerald-900/45 bg-[#030705]/70 p-6">
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Open to New Ideas
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  I enjoy learning new things, exploring creative ideas, and working on useful
                  digital projects. I welcome meaningful conversations and opportunities to grow.
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">Social Links</p>
                <div className="mt-3 flex flex-wrap items-center gap-5 text-sm">
                  <a
                    href={personalInfo.contact.phoneHref}
                    className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call</span>
                  </a>
                  {showWhatsapp && (
                    <a
                      href={personalInfo.contact.whatsapp.url as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                  <a
                    href={personalInfo.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personalInfo.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={`mailto:${personalInfo.contact.email}`}
                    className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-emerald-900/45 bg-[#030705]/60 p-5 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Purposes */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader
          kicker="Topics"
          title="What Can You Contact Me About?"
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CONTACT_PURPOSES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-emerald-900/45 bg-[#07130C]/55 p-6"
            >
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-emerald-900/40 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader kicker="Questions" title="Frequently Asked" />
          </div>
          <div className="lg:col-span-8 divide-y divide-emerald-900/45 border-y border-emerald-900/45">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-[#F8FAFC]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#34D399]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-[#94A3B8]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#F8FAFC]">
            Let’s Turn Ideas Into Reality
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#94A3B8]">
            Every meaningful project begins with a conversation. Feel free to get in touch and
            share your ideas.
          </p>
          <button
            type="button"
            onClick={scrollToForm}
            className="mt-8 rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors cursor-pointer"
          >
            Contact Me
          </button>
        </div>
      </section>
    </div>
  );
}
