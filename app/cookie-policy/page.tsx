import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function CookiePolicyPage() {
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
              <li className="text-brand-red">Cookie Policy</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
              Legal
            </span>
            <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[56px]">
              Cookie Policy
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
              <h2 className="text-2xl font-bold uppercase tracking-tight text-brand-black">1. What Are Cookies</h2>
              <p className="leading-relaxed text-brand-black/70">
                Cookies are small text files that are placed on your computer or mobile device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our services.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">2. How We Use Cookies</h2>
              <p className="leading-relaxed text-brand-black/70">
                We use cookies for various purposes, including:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70"><strong>Essential Cookies:</strong> Required for the website to function properly</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70"><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70"><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span className="text-brand-black/70"><strong>Preference Cookies:</strong> Remember your settings and preferences</span>
                </li>
              </ul>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">3. Types of Cookies We Use</h2>
              
              <h3 className="mt-6 text-xl font-bold text-brand-black">Session Cookies</h3>
              <p className="leading-relaxed text-brand-black/70">
                These are temporary cookies that are deleted when you close your browser. They help us maintain your session while you navigate the site.
              </p>

              <h3 className="mt-6 text-xl font-bold text-brand-black">Persistent Cookies</h3>
              <p className="leading-relaxed text-brand-black/70">
                These remain on your device for a set period or until you manually delete them. They help us remember your preferences for future visits.
              </p>

              <h3 className="mt-6 text-xl font-bold text-brand-black">Third-Party Cookies</h3>
              <p className="leading-relaxed text-brand-black/70">
                Some cookies are placed by third-party services like Google Analytics, Vercel, and social media platforms that appear on our site.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">4. Managing Your Cookies</h2>
              <p className="leading-relaxed text-brand-black/70">
                You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed.
              </p>
              <p className="mt-4 leading-relaxed text-brand-black/70">
                If you do this, however, you may have to manually adjust some preferences every time you visit a site and some services and functionalities may not work.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">5. Cookie Categories</h2>
              <div className="mt-6 overflow-hidden border border-brand-black/10">
                <table className="w-full">
                  <thead className="bg-brand-black">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-bold text-white">Category</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-white">Purpose</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-white">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-black/10">
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-brand-black">Essential</td>
                      <td className="px-6 py-4 text-sm text-brand-black/70">Core functionality</td>
                      <td className="px-6 py-4 text-sm text-brand-black/70">Session</td>
                    </tr>
                    <tr className="bg-brand-black/5">
                      <td className="px-6 py-4 text-sm font-medium text-brand-black">Analytics</td>
                      <td className="px-6 py-4 text-sm text-brand-black/70">Site usage tracking</td>
                      <td className="px-6 py-4 text-sm text-brand-black/70">1-2 years</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-brand-black">Marketing</td>
                      <td className="px-6 py-4 text-sm text-brand-black/70">Ad personalization</td>
                      <td className="px-6 py-4 text-sm text-brand-black/70">30-90 days</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">6. Updates to This Policy</h2>
              <p className="leading-relaxed text-brand-black/70">
                We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.
              </p>

              <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">7. Contact Us</h2>
              <p className="leading-relaxed text-brand-black/70">
                If you have questions about our use of cookies, please contact us at:
              </p>
              <p className="mt-2 font-medium text-brand-black">Email: privacy@targo.com</p>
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
