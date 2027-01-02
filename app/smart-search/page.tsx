import SmartSearch from "@/components/SmartSearch";

export const metadata = {
  title: "AI Smart Property Search",
  description: "Find approved Jaipur properties using Hindi, Hinglish or English.",
};

export default function SmartSearchPage() {
  return (
    <section className="wrap rise py-12">
      <h1 className="mb-6 text-4xl">AI Smart Property Search</h1>
      <SmartSearch />
    </section>
  );
}
