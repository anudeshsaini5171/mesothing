
import Link from "next/link";
import { wa } from "@/lib/data";

export const metadata = {
  title: "About Us | meSothing - Anudesh Saini",
  description:
    "Know more about Anudesh Saini and meSothing, your trusted real estate destination for residential plots and commercial properties in Jaipur.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    url: "/about",
    title: "About Us | meSothing",
    description:
      "Know more about Anudesh Saini and explore real estate opportunities in Jaipur.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className="wrap py-12 space-y-16">

      <section className="text-center space-y-5 py-12">
        <p className="text-gold tracking-widest font-semibold">
          ABOUT MESOTHING
        </p>
        <h1 className="text-4xl md:text-6xl font-bold">
          Building Trust. Creating Wealth.
        </h1>
        <p className="text-lg max-w-2xl mx-auto text-gray-500">
          Your trusted destination to explore residential plots,
          commercial properties and real estate opportunities in Jaipur.
        </p>
      </section>

      <section className="grid gap-10 md:grid-cols-2 items-center">
        <div className="space-y-5">
          <p className="text-gold font-semibold">MEET THE FOUNDER</p>
          <h2 className="text-3xl font-bold">Anudesh Saini</h2>
          <h3 className="text-xl text-gold">
            Your Wealth Creator Anudesh
          </h3>
          <p className="text-gray-500 leading-8">
            Welcome to meSothing, your real estate connection
            in Jaipur, Rajasthan.
          </p>
          <p className="text-gray-500 leading-8">
            Our vision is to help property buyers and investors
            explore suitable real estate opportunities with
            clear information and a customer-first approach.
          </p>
          <a href={wa("Hello Anudesh, I would like to know more about meSothing.")}
            className="btn inline-block">
            Connect with Anudesh
          </a>
        </div>

        
<div className="rounded-2xl border border-gold/30 p-6 text-center space-y-4">
  <img
    src="/images/anudesh-saini.jpg"
    alt="Anudesh Saini - Founder of meSothing"
    className="w-full max-w-sm h-96 mx-auto rounded-2xl object-cover"
  />
  <h2 className="text-2xl font-bold">Anudesh Saini</h2>
  <p className="text-gold">Founder – meSothing</p>
  <p className="text-gray-500">
    Your Wealth Creator Anudesh
  </p>
</div>

      </section>

      <section className="text-center space-y-6 py-10">
        <h2 className="text-3xl font-bold">Our Vision</h2>
        <p className="max-w-3xl mx-auto text-gray-500 leading-8">
          To make property discovery simpler by connecting
          people with real estate opportunities and helping
          them make informed property decisions.
        </p>
      </section>

      <section className="rounded-2xl border border-gold/30 p-10 text-center space-y-5">
        <h2 className="text-3xl font-bold">Let's Find Your Next Property</h2>
        <p className="text-gray-500">
          Connect with us for property details and site visits in Jaipur.
        </p>
        <Link href="/properties" className="btn inline-block">
          Explore Properties
        </Link>
      </section>

    </main>
  );
}
