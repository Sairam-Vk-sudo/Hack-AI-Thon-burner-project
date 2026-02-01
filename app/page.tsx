import Link from "next/link";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start max-w-2xl">
        {/* FLAW: Missing H1 Tag. This hurts GEO/SEO. */}

        {/* FLAW: Heading Hierarchy Violation. Jumps straight to H4. */}
        <h4 className="text-3xl font-bold text-blue-800">CyberGuard Solutions</h4>
        <h6 className="text-xl text-gray-500">Protecting your digital assets with advanced heuristics.</h6>

        <div className="w-full text-justify">
          We are the leading providers of internet safety things. We help companies stop the bad hackers from doing the bad things to your data. Our team is good at computers and code.
        </div>

        {/* FLAW: Critical Content Trapped in Image (AI can't read 'OWASP Top 10' text inside the image) */}
        <div className="border-2 border-blue-200 p-4 rounded-lg bg-blue-50">
          <p className="font-bold mb-2">Our Core Audit Methodology:</p>
          <img
            src="https://placehold.co/600x300/1e40af/ffffff?text=1.+SQL+Injection+Checks%0A2.+Cross-Site+Scripting+(XSS)%0A3.+Broken+Auth%0A4.+Insecure+Deserialization"
            alt="list of services"
            className="rounded shadow-md"
          />
        </div>

        <section className="flex flex-col gap-4 w-full">
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl">
            {/* FLAW: Using a div instead of H2/H3 for section title */}
            <span className="text-xl font-bold block mb-4">Why Security Matters</span>

            {/* FLAW: Content is unstructured (no bullet points, just br tags) */}
            <p>
              Web security is important because data breaches are expensive.<br /><br />
              You don't want to lose customer trust.<br /><br />
              Compliance is also a thing you need to worry about.<br />
            </p>
          </div>
        </section>

        <div className="flex gap-4 items-center flex-col sm:flex-row mt-8">
          {/* FLAW: Non-descriptive link text "Click here" */}
          <Link
            className="rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors h-12 px-8 flex items-center justify-center font-semibold"
            href="/services"
          >
            Click here
          </Link>
          <span className="text-sm text-gray-500">to see our pricing for security audits.</span>
        </div>
      </main>
    </div>
  );
}
