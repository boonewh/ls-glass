import Link from "next/link";
import Navbar from "@/components/Navbar";
import { SITE_NAME, bartlesville, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  `Glass & Shower Inquiries in Bartlesville, OK | ${SITE_NAME}`,
  "Contact Lone Star Glass & Shower in Bartlesville, Oklahoma. Request a quote or ask about service availability for your glass or shower project.",
  bartlesville.path,
);

export default function BartlesvillePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-texasNavy px-4 pt-36 pb-16 text-white sm:px-6">
          <div className="mx-auto max-w-5xl">
            <h1 className="font-heading text-4xl font-bold md:text-5xl">
              Lone Star Glass &amp; Shower in Bartlesville, Oklahoma
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-gray-200">
              Tell us about your glass or shower project. Our team can confirm what’s available in Bartlesville and help you with a quote.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold text-texasNavy">Bartlesville address</h2>
            <address className="mt-3 leading-relaxed not-italic">
              {bartlesville.street}<br />
              {bartlesville.city}, {bartlesville.state} {bartlesville.zip}
            </address>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-texasNavy">Request a quote</h2>
            <p className="mt-3 leading-relaxed">
              Choose Bartlesville in the quote form and include a short description of your project.
            </p>
            <Link
              href="/#contact"
              className="mt-5 inline-block rounded-sm bg-texasRed px-6 py-3 font-bold text-white transition hover:bg-red-800"
            >
              Open quote form
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
