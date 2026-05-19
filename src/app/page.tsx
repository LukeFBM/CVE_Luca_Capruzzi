import { CVEPageClient } from "@/components/cve-page-client";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0e1a] p-8">
      <div className="max-w-7xl mx-auto bg-card rounded-lg p-6">
        <CVEPageClient />
      </div>
    </main>
  );
}
