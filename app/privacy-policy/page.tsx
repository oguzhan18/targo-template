import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPolicyPage() {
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
              <li className="text-brand-red">Privacy Policy</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
              Legal
            </span>
            <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[56px]">
              Privacy Policy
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
                At Targo, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">1. Information We Collect</h2>
              
              <h3 className="mt-6 text-xl font-bold text-brand-black">Personal Information</h3>
              <p className="leading-relaxed text-brand-black/70">
                We may collect personal information that you voluntarily provide, including:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Name and contact information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Company and billing information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Shipping addresses and delivery details</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Payment information</span>
                </li>
              </ul>

              <h3 className="mt-6 text-xl font-bold text-brand-black">Automatically Collected Information</h3>
              <p className="leading-relaxed text-brand-black/70">
                When you visit our website, we automatically collect certain information, including:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">IP address and browser type</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Pages visited and time spent</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Device information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Referring website addresses</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">2. How We Use Your Information</h2>
              <p className="leading-relaxed text-brand-black/70">
                We use the information we collect to:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Provide and improve our logistics services</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Process shipments and deliveries</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Send order confirmations and tracking updates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Respond to your inquiries and support requests</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Send marketing communications (with your consent)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Comply with legal obligations</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">3. Information Sharing</h2>
              <p className="leading-relaxed text-brand-black/70">
                We do not sell your personal information. We may share your information with:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70"><strong>Service providers:</strong> Carriers, warehouses, and partners who deliver your shipments</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70"><strong>Payment processors:</strong> To process your transactions securely</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70"><strong>Legal authorities:</strong> When required by law or to protect our rights</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">4. Data Security</h2>
              <p className="leading-relaxed text-brand-black/70">
                We implement appropriate technical and organizational measures to protect your personal information, including:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">SSL encryption for data transmission</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Secure data centers with access controls</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Regular security assessments and updates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Employee training on data protection</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">5. Your Rights</h2>
              <p className="leading-relaxed text-brand-black/70">
                Depending on your location, you may have the right to:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Access your personal information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Correct inaccurate information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Delete your personal information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Object to processing of your information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Data portability</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70">Withdraw consent at any time</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">6. Cookies and Tracking</h2>
              <p className="leading-relaxed text-brand-black/70">
                We use cookies and similar technologies to enhance your experience on our website. For more information, please see our <Link href="/cookie-policy" className="text-brand-red hover:underline">Cookie Policy</Link>.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">7. Data Retention</h2>
              <p className="leading-relaxed text-brand-black/70">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">8. International Transfers</h2>
              <p className="leading-relaxed text-brand-black/70">
                Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place for such transfers.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">9. Children's Privacy</h2>
              <p className="leading-relaxed text-brand-black/70">
                Our services are not directed to individuals under 18. We do not knowingly collect personal information from children without parental consent.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">10. Changes to This Policy</h2>
              <p className="leading-relaxed text-brand-black/70">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the updated policy on our website.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">11. Contact Us</h2>
              <p className="leading-relaxed text-brand-black/70">
                If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
              </p>
              <p className="mt-2 font-medium text-brand-black">Email: privacy@targo.com</p>
              <p className="mt-1 font-medium text-brand-black">Phone: +1 (555) 123-4567</p>
              <p className="mt-1 font-medium text-brand-black">Address: 350 Fifth Avenue, New York, NY 10118</p>
              <p className="mt-4 font-medium text-brand-black">Data Protection Officer: dpo@targo.com</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
