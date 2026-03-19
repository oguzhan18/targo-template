import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header variant="solid" />
      
      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link href="/" className="text-white/50 transition-colors hover:text-white">Home</Link>
              </li>
              <li className="text-white/30">/</li>
              <li className="text-brand-red">Terms of Service</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
              Legal
            </span>
            <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[56px]">
              Terms of Service
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/60">
              Last updated: March 20, 2026
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="mx-auto max-w-3xl">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed text-brand-black/70">
                Welcome to Targo. These Terms of Service ("Terms") govern your access to and use of Targo's website and logistics services. By accessing or using our services, you agree to be bound by these Terms.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">1. Acceptance of Terms</h2>
              <p className="leading-relaxed text-brand-black/70">
                By accessing and using Targo's services, you accept and agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, please do not use our services.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">2. Services Description</h2>
              <p className="leading-relaxed text-brand-black/70">
                Targo provides logistics and supply chain management services including:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Road freight and ground transportation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Global shipping and international logistics</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Express delivery services</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Warehousing and distribution</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Supply chain management solutions</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">3. Account Registration</h2>
              <p className="leading-relaxed text-brand-black/70">
                To access certain services, you may need to create an account. You agree to provide accurate, current, and complete information and to update such information to keep it accurate.
              </p>
              <p className="mt-4 leading-relaxed text-brand-black/70">
                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">4. Shipping and Delivery</h2>
              <p className="leading-relaxed text-brand-black/70">
                When you ship goods through Targo, you agree to:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Provide accurate package information and weight</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Package items appropriately for transport</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Comply with all applicable shipping regulations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Pay all applicable fees and charges</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">5. Fees and Payment</h2>
              <p className="leading-relaxed text-brand-black/70">
                All fees for our services are displayed at the time of booking. Payment is processed at the time of shipment unless other arrangements have been made. We accept major credit cards and bank transfers.
              </p>
              <p className="mt-4 leading-relaxed text-brand-black/70">
                Late payments may incur interest at a rate of 1.5% per month or the maximum rate permitted by law.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">6. Liability Limitations</h2>
              <p className="leading-relaxed text-brand-black/70">
                Targo's liability for lost or damaged shipments is limited as follows:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Standard shipments: Up to $100 per shipment</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Declared value coverage available for additional charge</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Liability excludes indirect or consequential damages</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">7. Prohibited Items</h2>
              <p className="leading-relaxed text-brand-black/70">
                The following items cannot be shipped through Targo services:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Hazardous materials without proper certification</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Illegal substances or items</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Perishables without temperature-controlled handling</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Items prohibited by law in origin or destination countries</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">8. Intellectual Property</h2>
              <p className="leading-relaxed text-brand-black/70">
                All content on the Targo website, including text, graphics, logos, and software, is the property of Targo and protected by intellectual property laws.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">9. Termination</h2>
              <p className="leading-relaxed text-brand-black/70">
                We may terminate or suspend your access to our services immediately, without prior notice, for any reason, including breach of these Terms.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">10. Changes to Terms</h2>
              <p className="leading-relaxed text-brand-black/70">
                We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">11. Governing Law</h2>
              <p className="leading-relaxed text-brand-black/70">
                These Terms are governed by the laws of the State of New York. Any disputes arising from these Terms shall be resolved in the courts of New York County.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">12. Contact Information</h2>
              <p className="leading-relaxed text-brand-black/70">
                For questions about these Terms, please contact us:
              </p>
              <p className="mt-2 font-medium text-brand-black">Email: legal@targo.com</p>
              <p className="mt-1 font-medium text-brand-black">Phone: +1 (555) 123-4567</p>
              <p className="mt-1 font-medium text-brand-black">Address: 350 Fifth Avenue, New York, NY 10118</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
