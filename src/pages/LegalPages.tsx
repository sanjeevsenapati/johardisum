import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { ArrowLeft } from 'lucide-react';

export function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="How JOHARDISUM DEVELOPMENT OF ODISHA handles enquiries and membership application data."
        breadcrumb="Privacy Policy"
      />
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-emerald-950">
            1. Information We Collect
          </h2>
          <p>
            When you submit a contact enquiry or a membership/volunteer application, we collect only
            the details you voluntarily provide (such as your name, contact details, village/district,
            areas of interest, and consent confirmation).
          </p>
          <h2 className="font-display text-2xl font-bold text-emerald-950">
            2. Protection of Personal Details
          </h2>
          <p>
            Personal member information, phone numbers, email addresses, and home addresses are
            never publicly displayed on the website without explicit consent. Executive Committee
            listings display only official names and designations.
          </p>
          <h2 className="font-display text-2xl font-bold text-emerald-950">
            3. Static Hosting Storage Notice
          </h2>
          <p>
            This GitHub Pages deployment stores demonstration submissions locally in your browser
            storage (`localStorage`) so you can test workflows interactively without a backend
            server.
          </p>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Terms governing the use of the official website of JOHARDISUM DEVELOPMENT OF ODISHA."
        breadcrumb="Terms & Conditions"
      />
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-emerald-950">
            1. Community Purpose
          </h2>
          <p>
            This website provides information about the social development, sports, cultural,
            educational, and awareness initiatives of JOHARDISUM DEVELOPMENT OF ODISHA.
          </p>
          <h2 className="font-display text-2xl font-bold text-emerald-950">
            2. Membership Approval
          </h2>
          <p>
            Submitting a membership application does not automatically grant membership. All
            applications are subject to review and approval by the Executive Committee.
          </p>
          <h2 className="font-display text-2xl font-bold text-emerald-950">
            3. Awareness &amp; Guidance Scope
          </h2>
          <p>
            Rights &amp; Justice initiatives consist strictly of public awareness and guidance
            toward recognised authorities and legal aid services, and do not constitute formal
            legal representation.
          </p>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <section className="py-24 bg-white text-center px-4">
      <div className="mx-auto max-w-lg space-y-5">
        <p className="text-sm font-bold uppercase tracking-widest text-orange-600">404 Error</p>
        <h1 className="font-display text-4xl font-bold text-emerald-950">Page Not Found</h1>
        <p className="text-stone-600 text-sm leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </section>
  );
}
