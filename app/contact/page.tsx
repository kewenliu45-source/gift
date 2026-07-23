import { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { CopyWechatButton } from "@/components/public/CopyWechatButton";
import { FaqAccordion } from "@/components/public/FaqAccordion";

export const metadata: Metadata = {
  title: "Contact Me on WeChat | Surprise Gift",
  description:
    "Add Surprise Gift on WeChat to buy products from Chinese platforms. Send a link or screenshot and get help with price, availability, PayPal settlement, and shipping.",
  keywords: [
    "contact WeChat",
    "Taobao shopping agent contact",
    "personal shopper China contact",
  ],
};

const contactSteps = [
  "Add me on WeChat using the QR code or ID.",
  "Send a product link, screenshot, gift request, or budget.",
  "I confirm price, availability, seller risk, fees, and shipping.",
  "You approve, I purchase, and I update you on WeChat.",
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <section className="overflow-hidden bg-gradient-to-br from-white via-[var(--color-bg-primary)] to-[var(--color-bg-peach)] py-12 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="eyebrow mb-3">Contact</p>
              <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">
                Let&apos;s make it easy to get the things you love from China.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-text-secondary)]">
                Send me a link, screenshot, or your request on WeChat. I will help you confirm price, availability, payment, and shipping.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {["Real person", "Careful & safe", "Here to help"].map((label) => (
                  <div key={label} className="rounded-lg bg-white/80 p-4 shadow-sm">
                    <p className="font-extrabold">{label}</p>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                      Personal checking before you pay.
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="soft-panel bg-white p-6 md:p-8">
              <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
                <img
                  src={siteConfig.wechat.qrImagePath}
                  alt="WeChat QR code"
                  className="mx-auto h-56 w-56 rounded-lg bg-white object-contain p-2 shadow-sm"
                />
                <div className="text-center md:text-left">
                  <p className="text-sm font-bold text-[var(--color-text-secondary)]">My WeChat ID</p>
                  <p className="mt-2 font-mono text-4xl font-extrabold text-[var(--color-wechat)]">
                    {siteConfig.wechat.id}
                  </p>
                  <p className="mt-4 leading-relaxed text-[var(--color-text-secondary)]">
                    Add me on WeChat and send your request, link, or screenshot.
                  </p>
                  <CopyWechatButton variant="outline" size="lg" className="mt-6 w-full md:w-auto" />
                </div>
              </div>
              <div className="mt-6 rounded-lg border border-[var(--color-border-light)] bg-[var(--color-bg-mint)] p-4 text-center text-sm text-[var(--color-text-secondary)]">
                Your conversations stay private and are handled directly on WeChat.
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-[1fr_1fr]">
            <div className="soft-panel p-6 md:p-8">
              <h2 className="mb-6 text-2xl font-extrabold">How to contact me</h2>
              <ol className="space-y-5">
                {contactSteps.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--color-bg-soft-red)] text-sm font-extrabold text-[var(--color-coral)]">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed text-[var(--color-text-secondary)]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="soft-panel p-6 md:p-8">
              <h2 className="mb-6 text-2xl font-extrabold">What you can send me</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {siteConfig.whatToSend.map((item) => (
                  <div key={item} className="rounded-lg border border-[var(--color-border-light)] bg-[var(--color-bg-primary)] p-4 text-sm font-bold">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-10">
          <div className="mx-auto grid max-w-6xl gap-5 px-4 md:grid-cols-3">
            <div className="soft-panel bg-[var(--color-bg-paypal)] p-6">
              <h2 className="mb-3 text-xl font-extrabold">Payment with PayPal only</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {siteConfig.paypal.note} {siteConfig.paypal.boundary}
              </p>
            </div>
            <div className="soft-panel p-6">
              <h2 className="mb-3 text-xl font-extrabold">What I help with</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Price and availability confirmation, seller and platform checking, payment summary, purchase, and delivery updates.
              </p>
            </div>
            <div className="soft-panel bg-[var(--color-bg-soft-red)] p-6">
              <h2 className="mb-3 text-xl font-extrabold">What I do not do</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                No money transfer, no remittance, no currency exchange, no Xianyu, and no restricted or prohibited goods.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="mb-8 text-3xl font-extrabold">Frequently Asked Questions</h2>
            <FaqAccordion items={[...siteConfig.faq]} />
          </div>
        </section>

        <section className="bg-white py-10">
          <div className="mx-auto max-w-6xl px-4">
            <div className="soft-panel flex flex-col gap-4 bg-[var(--color-bg-soft-red)] p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-extrabold">Still have questions?</h2>
                <p className="mt-1 text-[var(--color-text-secondary)]">
                  Just message me on WeChat. I&apos;m happy to help.
                </p>
              </div>
              <CopyWechatButton variant="primary" size="lg" showId />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
