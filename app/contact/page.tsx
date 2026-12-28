
import Link from "next/link";
import { wa } from "@/lib/data";
import { Lead } from "@/components/Client";
export const metadata = {
  title: "Contact Us | Highfly Real Estate - Anudesh Saini",
  description:
    "Contact Anudesh Saini at Highfly Real Estate for residential plots, commercial properties, investment opportunities and site visits in Jaipur.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "/contact",
    title: "Contact Us | Highfly Real Estate",
    description:
      "Connect with Anudesh Saini for property details and site visits in Jaipur.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="wrap py-12 space-y-10">
      <section className="text-center space-y-4">
        <p className="text-gold font-semibold tracking-widest">
          HIGHFLY REAL ESTATE
        </p>
        <h1 className="text-4xl font-bold">
          Let's Find Your Dream Property
        </h1>
        <p className="text-lg">
          Your Wealth Creator Anudesh
        </p>
        <p className="text-gray-500">
          Connect with us for property details, investment opportunities
          and site visits in Jaipur.
        </p>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Contact Information</h2>

          <div>
            <p className="font-semibold">Founder</p>
            <p>Anudesh Saini</p>
          </div>

          <div>
            <p className="font-semibold">WhatsApp</p>
            <a href={wa("Hello, I want property details.")}
              className="text-gold underline">
              +91 99506 46443
            </a>
          </div>

          <a href="tel:+919950646443" className="btn block text-center">
            Call Now
          </a>

          <a href={wa("Hello Anudesh, I want to schedule a site visit.")}
            className="btn block text-center">
            Schedule Your FREE Site Visit on WhatsApp
          </a>

          <div>
            <h3 className="font-semibold mb-2">Our Location</h3>
            <iframe
              title="Jaipur Location"
              src="https://www.google.com/maps?q=Jaipur,Rajasthan&output=embed"
              className="w-full h-64"
              loading="lazy"
            />
          </div>
        </div>

        <div className="rounded-xl border p-6 space-y-4">
          <h2 className="text-2xl font-bold">Send an Inquiry</h2>
          <p className="text-gray-500">
            Share your details. Our team will contact you.
          </p>
          <Lead hi={false} property="General Inquiry" />
        </div>
      </section>
    </main>
  );
}
