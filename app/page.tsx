import Link from "next/link";
import { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { CopyWechatButton } from "@/components/public/CopyWechatButton";
import { prisma } from "@/lib/db";
import { getActiveCategories, getActiveHomepageImages, getFeaturedProducts } from "@/lib/cms";
import { ProductCard } from "@/components/public/ProductCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
  },
};

function WeChatIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.6 5.2C5.4 5.2 2 7.9 2 11.3c0 1.9 1.1 3.6 2.8 4.7l-.6 2.1 2.4-1.2c.9.3 1.9.5 3 .5 4.2 0 7.6-2.7 7.6-6.1S13.8 5.2 9.6 5.2Zm-2.5 5.2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm5 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" />
      <path d="M22 14.6c0-2.7-2.7-4.9-6.1-5.1.2.6.4 1.2.4 1.8 0 3.9-3.8 7.1-8.6 7.1h-.3c1.1 1.1 2.9 1.8 4.8 1.8.9 0 1.7-.1 2.4-.4l2 1 .5-1.7c2.9-.7 4.9-2.4 4.9-4.5Z" />
    </svg>
  );
}

function MiniCategoryCard({
  title,
  imageUrl,
  altText,
}: {
  title: string;
  imageUrl: string | null;
  altText: string;
}) {
  return (
    <Link
      href={siteConfig.routes.contact}
      className="group overflow-hidden rounded-lg border border-[var(--color-border-light)] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="aspect-[1.42] bg-[var(--color-bg-peach)]">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={altText}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="grid h-full place-items-center text-xs font-bold text-[var(--color-coral)]">
            {title}
          </div>
        )}
      </div>
      <div className="px-2 py-2 text-center text-xs font-bold text-[var(--color-text-primary)] md:text-sm">
        {title}
      </div>
    </Link>
  );
}

const whyItems = [
  "Personal attention and careful checking",
  "Flexible help for different platforms and sellers",
  "Better communication and timely updates",
  "I care about your experience and satisfaction",
];

type HomeContent = {
  categories: Awaited<ReturnType<typeof getActiveCategories>>;
  homepageImages: Awaited<ReturnType<typeof getActiveHomepageImages>>;
  featuredProducts: Awaited<ReturnType<typeof getFeaturedProducts>>;
};

async function getHomeContent(): Promise<HomeContent> {
  try {
    const [categories, homepageImages, featuredProducts] = await Promise.all([
      getActiveCategories(prisma),
      getActiveHomepageImages(prisma),
      getFeaturedProducts(prisma, 8),
    ]);

    return { categories, homepageImages, featuredProducts };
  } catch (error) {
    console.error("Failed to load home content:", error);
    return {
      categories: [],
      homepageImages: [],
      featuredProducts: [],
    };
  }
}

export default async function HomePage() {
  const { categories, homepageImages, featuredProducts } = await getHomeContent();

  const heroImage = homepageImages[0]?.imageUrl || "/images/placeholders/hero-1.jpg";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-white">
          <div className="absolute inset-y-0 right-0 hidden w-[52%] md:block">
            <img
              src={heroImage}
              alt={homepageImages[0]?.altText || "Gift display with products"}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/25 to-transparent" />
          </div>

          <div className="mx-auto grid max-w-6xl gap-7 px-4 py-8 md:min-h-[455px] md:grid-cols-[0.48fr_0.52fr] md:py-11">
            <div className="relative z-10">
              <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] text-[var(--color-text-primary)] md:text-5xl">
                Buy from Chinese platforms with help from a real person.
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--color-text-secondary)]">
                I help you purchase items from Taobao, Tmall, JD.com, Xiaohongshu-inspired shops,
                local delivery apps, and other Chinese platforms. Send me a link or screenshot on
                WeChat, and I&apos;ll help confirm price, availability, payment, and shipping.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href={siteConfig.routes.contact} className="btn-primary min-h-12 px-7 text-base">
                  <WeChatIcon />
                  Add me on WeChat
                </Link>
                <Link href={siteConfig.routes.contact} className="btn-outline min-h-12 px-7 text-base">
                  Send me a product link
                </Link>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <Link href={siteConfig.routes.contact} className="btn-outline border px-4 py-3 text-sm">
                  Ask on WeChat
                </Link>
                <CopyWechatButton variant="ghost" size="md" className="border border-[var(--color-border-light)] bg-white" />
                <Link
                  href={siteConfig.routes.thingsICanBuy}
                  className="btn-ghost border border-[var(--color-border-light)] bg-white px-4 py-3 text-sm"
                >
                  See what I can buy
                </Link>
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm">
                <span className="font-extrabold">WeChat ID:</span>
                <span className="font-mono text-lg font-extrabold text-[var(--color-coral)]">
                  {siteConfig.wechat.id}
                </span>
              </div>
            </div>

            <div className="relative min-h-[330px] md:min-h-0">
              <img
                src={heroImage}
                alt={homepageImages[0]?.altText || "Gift display with products"}
                className="h-[330px] w-full rounded-lg object-cover md:hidden"
              />
              <div className="absolute bottom-0 right-3 w-56 rounded-lg bg-white p-4 text-center shadow-xl md:bottom-auto md:right-0 md:top-0 md:w-48">
                <p className="mb-3 text-sm font-extrabold leading-tight">
                  Scan or copy my<br />WeChat ID
                </p>
                <img
                  src={siteConfig.wechat.qrImagePath}
                  alt="WeChat QR code"
                  className="mx-auto h-32 w-32 rounded-lg object-contain md:h-28 md:w-28"
                />
                <p className="mt-2 font-mono text-lg font-extrabold text-[var(--color-wechat)]">
                  {siteConfig.wechat.id}
                </p>
                <CopyWechatButton variant="ghost" size="sm" className="mt-3 w-full bg-[var(--color-bg-mint)]" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-bg-primary)] py-8">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-2xl font-extrabold">
              Things I Can Help You Buy
            </h2>

            {categories.length > 0 ? (
              <>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                  {categories.slice(0, 8).map((category) => (
                    <MiniCategoryCard
                      key={category.id}
                      title={category.title}
                      imageUrl={category.imageUrl}
                      altText={category.altText}
                    />
                  ))}
                </div>
                <div className="mt-5 text-center">
                  <Link href={siteConfig.routes.thingsICanBuy} className="btn-outline px-6 py-2 text-sm">
                    See more on Things I Can Buy
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </>
            ) : (
              <div className="mt-6 rounded-lg bg-white p-8 text-center text-[var(--color-text-secondary)] shadow-sm">
                Categories coming soon. Send me a product link on WeChat for now.
              </div>
            )}
          </div>
        </section>

        {featuredProducts.length > 0 && (
          <section className="bg-white py-10">
            <div className="mx-auto max-w-6xl px-4">
              <div className="mb-8 text-center">
                <h2 className="text-2xl font-extrabold md:text-3xl">Popular Products</h2>
                <p className="mt-2 text-[var(--color-text-secondary)]">
                  Browse some of the items I can help you buy from Chinese platforms.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    title={product.title}
                    description={product.description}
                    referencePrice={product.referencePrice}
                    platform={product.platform}
                    imageUrl={product.imageUrl}
                    altText={product.altText}
                  />
                ))}
              </div>
              <div className="mt-8 text-center">
                <Link href={siteConfig.routes.thingsICanBuy} className="btn-outline px-6 py-2 text-sm">
                  See all products
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </section>
        )}

        <section className="bg-white py-6">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-lg bg-[var(--color-bg-soft-red)] p-6 shadow-sm">
              <h2 className="mb-6 text-2xl font-extrabold">How It Works</h2>
              <div className="grid gap-5 sm:grid-cols-4">
                {siteConfig.howItWorks.map((item, index) => (
                  <div key={item.step} className="relative text-center">
                    {index < siteConfig.howItWorks.length - 1 && (
                      <div className="absolute left-[62%] top-7 hidden h-px w-[76%] bg-[var(--color-border)] sm:block" />
                    )}
                    <div className="relative mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-white text-[var(--color-coral)] shadow-sm">
                      <span className="font-extrabold">{item.step}</span>
                    </div>
                    <h3 className="text-sm font-extrabold">{item.title.replace("I ", "")}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-[var(--color-bg-paypal)] p-6 shadow-sm">
              <h2 className="mb-5 text-2xl font-extrabold">Payment & Fees</h2>
              <div className="flex items-start gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white text-3xl font-extrabold text-[#006FCF] shadow-sm">
                  P
                </div>
                <div className="space-y-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  <p>{siteConfig.paypal.note}</p>
                  <p>{siteConfig.paypal.boundary}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white pb-5">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-3">
            <div className="rounded-lg bg-[var(--color-bg-mint)] p-5 shadow-sm">
              <h3 className="mb-3 text-lg font-extrabold">Platforms I Can Buy From</h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {siteConfig.supportedPlatforms.join(", ")}.
              </p>
            </div>
            <div className="rounded-lg bg-[var(--color-bg-soft-red)] p-5 shadow-sm">
              <h3 className="mb-3 text-lg font-extrabold">Not Supported / Not Guaranteed</h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {siteConfig.notSupported.join(", ")}. No money transfer, remittance, cash transfer, or currency exchange.
              </p>
            </div>
            <div className="rounded-lg bg-[var(--color-bg-peach)] p-5 shadow-sm">
              <h3 className="mb-3 text-lg font-extrabold">Why Choose a Real Person?</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                {whyItems.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-[var(--color-coral)]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="sticky bottom-0 z-40 border-t border-[var(--color-border-light)] bg-[var(--color-bg-peach)]/95 py-3 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--color-wechat)] text-white">
                <WeChatIcon />
              </div>
              <div>
                <p className="font-extrabold">Let&apos;s make it easy to get the things you love from China.</p>
                <p className="text-sm text-[var(--color-text-secondary)]">Add me on WeChat and send me what you want.</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href={siteConfig.routes.contact} className="btn-primary px-7 py-3 text-sm">
                <WeChatIcon />
                Add me on WeChat
              </Link>
              <Link href={siteConfig.routes.contact} className="btn-outline px-7 py-3 text-sm">
                Scan QR Code
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
