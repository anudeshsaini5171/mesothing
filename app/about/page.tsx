import Link from "next/link";
import { wa } from "@/lib/data";

export const metadata = {
  title: "About meSothing Jaipur | Official Brand & Anudesh Saini",
  description:
    "Discover meSothing, an independent Jaipur real estate brand founded by Anudesh Saini, sharing property opportunities, project information and practical guidance.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    url: "/about",
    title: "About meSothing Jaipur | Anudesh Saini",
    description:
      "Meet the founder and learn about the meSothing brand, its vision and its approach to property discovery in Jaipur.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className="wrap py-12 space-y-16">
      <section className="text-center space-y-5 py-12">
        <p className="text-gold tracking-widest font-semibold">
          THE STORY OF MESOTHING
        </p>
        <h1 className="text-4xl md:text-6xl font-bold">
          Welcome to meSothing
        </h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-500 leading-8">
          meSothing is an independent real estate brand based in Jaipur,
          Rajasthan. It brings property opportunities, project information
          and real estate guidance together in one place.
        </p>
      </section>

      <section className="grid gap-10 md:grid-cols-2 items-center">
        <div className="space-y-5">
          <p className="text-gold font-semibold">MEET THE FOUNDER</p>
          <h2 className="text-3xl font-bold">Anudesh Saini</h2>
          <h3 className="text-xl text-gold">Your Wealth Creator Anudesh</h3>
          <p className="text-gray-500 leading-8">
            meSothing was created to make exploring real estate in Jaipur
            simpler and more transparent. The website helps visitors discover
            residential plots, commercial properties, townships, flats and
            villas, and find information to support their next steps.
          </p>
          <p className="text-gray-500 leading-8">
            Founded by Anudesh Saini, meSothing focuses on clear project
            details, useful property information and direct communication.
            Buyers and investors are encouraged to review relevant documents
            and verify project details before making a decision.
          </p>
          <a
            href={wa("Hello Anudesh, I would like to know more about meSothing.")}
            className="btn inline-block"
          >
            Connect with Anudesh
          </a>
        </div>

        <div className="rounded-2xl border border-gold/30 p-6 text-center space-y-4">
          <img
            src="/images/anudesh-saini.jpg"
            alt="Anudesh Saini, founder of meSothing"
            className="w-full max-w-sm h-96 mx-auto rounded-2xl object-cover"
          />
          <h2 className="text-2xl font-bold">Anudesh Saini</h2>
          <p className="text-gold">Founder of meSothing</p>
          <p className="text-gray-500">Your Wealth Creator Anudesh</p>
        </div>
      </section>

      <section className="text-center space-y-6 py-10">
        <h2 className="text-3xl font-bold">The meSothing Vision</h2>
        <p className="max-w-3xl mx-auto text-gray-500 leading-8">
          Our vision is to make property discovery easier through accessible
          information, thoughtful guidance and a straightforward way to
          connect about real estate opportunities in Jaipur and Rajasthan.
        </p>
      </section>

      <section className="rounded-2xl border border-gold/30 p-10 text-center space-y-5">
        <h2 className="text-3xl font-bold">Explore meSothing</h2>
        <p className="text-gray-500">
          Browse property categories or contact us to ask about a project or
          arrange a site visit.
        </p>
        <Link href="/properties" className="btn inline-block">
          Explore Properties
        </Link>
      </section>
    </main>
  );
}
