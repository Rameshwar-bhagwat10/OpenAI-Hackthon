import Link from 'next/link';
import Card, { CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-teal-50">
        <div className="container-main py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-6">
                🌊 AI-Powered Coastal Safety
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
                Real-Time Coastal Hazard Intelligence Powered by{' '}
                <span className="text-primary">AI</span>
              </h1>
              <p className="text-lg md:text-xl text-text-muted mb-8 max-w-xl mx-auto lg:mx-0">
                Citizens report hazards. AI verifies and analyzes. Authorities respond faster.
                Together, we protect coastal communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/report">
                  <Button variant="primary" size="lg">
                    Report a Hazard
                  </Button>
                </Link>
                <Link href="/map">
                  <Button variant="outline" size="lg">
                    View Safety Map
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl absolute -top-10 -right-10" />
                <div className="relative bg-white rounded-2xl shadow-xl p-8 border border-border">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-sky-50 rounded-xl p-4 text-center">
                      <span className="text-3xl">📍</span>
                      <p className="text-sm font-medium text-text-primary mt-2">Live Reports</p>
                    </div>
                    <div className="bg-teal-50 rounded-xl p-4 text-center">
                      <span className="text-3xl">🤖</span>
                      <p className="text-sm font-medium text-text-primary mt-2">AI Analysis</p>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-4 text-center">
                      <span className="text-3xl">🗺️</span>
                      <p className="text-sm font-medium text-text-primary mt-2">Risk Maps</p>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-4 text-center">
                      <span className="text-3xl">🚨</span>
                      <p className="text-sm font-medium text-text-primary mt-2">Fast Response</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              The Challenge We Face
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Coastal communities are vulnerable. Traditional monitoring systems aren&apos;t enough.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card hover>
              <CardBody className="text-center p-6">
                <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏖️</span>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">7,500 km Coastline</h3>
                <p className="text-text-muted">
                  India&apos;s vast coastline is home to millions, facing increasing climate threats.
                </p>
              </CardBody>
            </Card>
            <Card hover>
              <CardBody className="text-center p-6">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⚠️</span>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">Rising Hazards</h3>
                <p className="text-text-muted">
                  Erosion, flooding, and storm surges are becoming more frequent and severe.
                </p>
              </CardBody>
            </Card>
            <Card hover>
              <CardBody className="text-center p-6">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🛰️</span>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">Monitoring Gaps</h3>
                <p className="text-text-muted">
                  Satellite systems miss ground-level realities. Local insights are crucial.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Overview */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Our AI-Powered Solution
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Combining citizen intelligence with AI to create a real-time coastal safety network.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Citizen Reports</h3>
              <ul className="space-y-2 text-text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Geo-tagged hazard reports
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Photo & video evidence
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Multilingual support
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-border relative">
              <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 text-2xl text-primary">→</div>
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">AI Analysis</h3>
              <ul className="space-y-2 text-text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Auto-translation & categorization
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Trust scoring system
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Risk level assessment
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-border relative">
              <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 text-2xl text-primary">→</div>
              <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Authority Dashboard</h3>
              <ul className="space-y-2 text-text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Real-time risk maps
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  AI-powered insights
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">✓</span>
                  Alert management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              How It Works
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Three simple steps to safer coastlines.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">Citizens Report</h3>
              <p className="text-text-muted">
                Locals spot a hazard and submit a report with location, photos, and description.
              </p>
            </div>
            <div className="text-center relative">
              <div className="hidden md:block absolute left-0 top-8 w-full h-0.5 bg-gradient-to-r from-primary to-secondary -z-10" />
              <div className="w-16 h-16 bg-secondary text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">AI Processes</h3>
              <p className="text-text-muted">
                Our AI verifies, categorizes, and assesses the risk level of each report.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-warning text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">Authorities Act</h3>
              <p className="text-text-muted">
                Officials receive alerts, view risk maps, and coordinate rapid response.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Benefits for Everyone
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              A platform designed for both citizens and authorities.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardBody className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">👥</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-text-primary">For Citizens</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-secondary/10 rounded-full flex items-center justify-center text-secondary text-sm flex-shrink-0 mt-0.5">✓</span>
                    <div>
                      <p className="font-medium text-text-primary">Faster Emergency Response</p>
                      <p className="text-sm text-text-muted">Your reports trigger immediate action</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-secondary/10 rounded-full flex items-center justify-center text-secondary text-sm flex-shrink-0 mt-0.5">✓</span>
                    <div>
                      <p className="font-medium text-text-primary">Community Safety</p>
                      <p className="text-sm text-text-muted">Stay informed about local hazards</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-secondary/10 rounded-full flex items-center justify-center text-secondary text-sm flex-shrink-0 mt-0.5">✓</span>
                    <div>
                      <p className="font-medium text-text-primary">Simple Reporting</p>
                      <p className="text-sm text-text-muted">Easy-to-use interface in your language</p>
                    </div>
                  </li>
                </ul>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🏛️</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-text-primary">For Authorities</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-secondary/10 rounded-full flex items-center justify-center text-secondary text-sm flex-shrink-0 mt-0.5">✓</span>
                    <div>
                      <p className="font-medium text-text-primary">Real-Time Intelligence</p>
                      <p className="text-sm text-text-muted">Ground-level data as it happens</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-secondary/10 rounded-full flex items-center justify-center text-secondary text-sm flex-shrink-0 mt-0.5">✓</span>
                    <div>
                      <p className="font-medium text-text-primary">Reduced Misinformation</p>
                      <p className="text-sm text-text-muted">AI-verified and trust-scored reports</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-secondary/10 rounded-full flex items-center justify-center text-secondary text-sm flex-shrink-0 mt-0.5">✓</span>
                    <div>
                      <p className="font-medium text-text-primary">Better Resource Planning</p>
                      <p className="text-sm text-text-muted">Data-driven decision making</p>
                    </div>
                  </li>
                </ul>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-secondary">
        <div className="container-main text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Help Protect Our Coastlines Today
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Join thousands of citizens and authorities working together for safer coastal communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/report">
              <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-slate-100">
                Report Hazard Now
              </Button>
            </Link>
            <Link href="/authority/dashboard">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Authority Dashboard Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
