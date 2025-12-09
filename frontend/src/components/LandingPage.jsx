// src/components/LandingPage.jsx
import Navbar from "./Navbar.jsx";
import OurProjectsSection from "./OurProjectsSection.jsx";
import HappyClientsSection from "./HappyClientsSection.jsx";
import ContactForm from "./ContactForm.jsx";
import NewsletterSection from "./NewsletterSection.jsx";
import Footer from "./Footer.jsx";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      {/* HERO */}
      <section className="bg-slate-900 px-6 py-12 text-white md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-center">
          {/* LEFT */}
          <div className="flex-1 space-y-4">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs">
              RealTrust · Consultation, Design &amp; Marketing
            </span>

            <h1 className="text-3xl font-bold leading-snug md:text-4xl">
              Make your Customers Happy by giving Services.
            </h1>

            <p className="max-w-xl text-sm text-slate-200">
              We help startups and businesses to grow digitally with strong
              brand identity, customer-focused design and result-driven campaigns.
            </p>

            <ul className="mt-2 space-y-1 text-sm">
              <li>✔ Strategy &amp; Brand Consultation</li>
              <li>✔ UI/UX &amp; Product Design</li>
              <li>✔ Digital Marketing &amp; Campaigns</li>
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button className="rounded-md bg-orange-500 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-400">
                Book A Consultation
              </button>
              <button className="flex items-center gap-1 rounded-md border border-slate-400/70 px-3 py-1.5 text-[11px] text-slate-100 hover:bg-white/10">
                🕑 SCHEDULE A CALL
              </button>
            </div>

            {/* stats */}
            <div className="mt-6 grid gap-6 text-sm text-slate-100 md:grid-cols-3">
              <div>
                <div className="text-2xl font-bold">285+</div>
                <div className="text-slate-300">Successful Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold">94%</div>
                <div className="text-slate-300">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-2xl font-bold">120+</div>
                <div className="text-slate-300">Active Clients</div>
              </div>
            </div>
          </div>

          {/* RIGHT – card */}
          <div className="flex-1 md:max-w-sm">
            <div className="rounded-2xl bg-white p-6 text-slate-900 shadow-xl">
              <h3 className="text-lg font-semibold">Get a Free Consultation</h3>
              <p className="mt-1 text-xs text-gray-500">
                Fill this form and our team will contact you within 24 hours.
              </p>
              <div className="mt-4">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROJECTS */}
      <section className="px-6 py-12 md:px-10">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold">Our Projects</h2>
            <p className="text-sm text-gray-600">
              Have a look at some of our latest works and successful collaborations.
            </p>
          </div>
          <OurProjectsSection />
        </div>
      </section>

      {/* HAPPY CLIENTS */}
      <section className="bg-slate-100 px-6 py-12 md:px-10">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold">Happy Clients</h2>
            <p className="text-sm text-gray-600">
              Listen to what our clients say about our services and support.
            </p>
          </div>
          <HappyClientsSection />
        </div>
      </section>

      {/* NEWSLETTER + EXTRA FORM */}
      <section className="px-6 py-12 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row">
          <div className="flex-1 space-y-3">
            <h3 className="text-xl font-semibold">
              Subscribe to our Newsletter
            </h3>
            <p className="text-sm text-gray-600">
              Be the first to know about new services, case studies and marketing tips.
            </p>
            <NewsletterSection />
          </div>

          <div className="flex-1 space-y-3">
            <h3 className="text-xl font-semibold">Need a Custom Solution?</h3>
            <p className="text-sm text-gray-600">
              Tell us more about your business needs and we will build a custom plan for you.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
