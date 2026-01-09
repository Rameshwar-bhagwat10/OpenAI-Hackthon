import Link from 'next/link';

export default function LandingPage() {
  return (
    <section className="container-main py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center">
        {/* Hero Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
          Real-Time Coastal Hazard Reporting with{' '}
          <span className="text-primary">AI</span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-text-muted mb-10 max-w-2xl mx-auto">
          Citizen-powered intelligence for faster disaster response. 
          Report hazards, stay informed, and help protect coastal communities.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/report" className="btn btn-primary text-base">
            Report Hazard
          </Link>
          <Link href="/map" className="btn btn-secondary text-base">
            View Safety Map
          </Link>
        </div>
      </div>
    </section>
  );
}
