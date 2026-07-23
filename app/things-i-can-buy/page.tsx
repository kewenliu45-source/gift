import Link from "next/link";
import { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { CopyWechatButton } from "@/components/public/CopyWechatButton";
import { prisma } from "@/lib/db";
import { getActiveCategories, getActiveProducts } from "@/lib/cms";
import { ProductCard } from "@/components/public/ProductCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Things I Can Help You Buy | Surprise Gift",
  description:
    "Browse product categories from Chinese platforms. Send me a product link or screenshot on WeChat and I will help confirm price, availability, PayPal settlement, and shipping.",
  keywords: [
    "buy from Taobao",
    "Chinese products",
    "Taobao shopping agent",
    "personal shopper China",
  ],
};

type ThingsICanBuyContent = {
  categories: Awaited<ReturnType<typeof getActiveCategories>>;
  allProducts: Awaited<ReturnType<typeof getActiveProducts>>;
};

async function getThingsICanBuyContent(): Promise<ThingsICanBuyContent> {
  try {
    const [categories, allProducts] = await Promise.all([
      getActiveCategories(prisma),
      getActiveProducts(prisma),
    ]);

    return { categories, allProducts };
  } catch (error) {
    console.error("Failed to load product showcase content:", error);
    return {
      categories: [],
      allProducts: [],
    };
  }
}

export default async function ThingsICanBuyPage() {
  const { categories, allProducts } = await getThingsICanBuyContent();

  // Group products by category
  const productsByCategory = new Map<string, typeof allProducts>();
  for (const product of allProducts) {
    const existing = productsByCategory.get(product.categoryId) || [];
    existing.push(product);
    productsByCategory.set(product.categoryId, existing);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4">
            <p className="eyebrow mb-3">Product showcase</p>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">
              Things I can help you buy
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-text-secondary)]">
              I can help you purchase items from many Chinese platforms and shops. Send me a link or screenshot on WeChat, and I will check whether it is suitable to buy.
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-6xl px-4">
            {categories.length > 0 ? (
              <div className="space-y-12">
                {categories.map((category) => {
                  const categoryProducts = productsByCategory.get(category.id) || [];
                  return (
                    <article key={category.id} className="rounded-lg bg-white p-6 shadow-sm md:p-8">
                      <div className="mb-6 flex items-start gap-4">
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--color-bg-soft-red)] text-[var(--color-coral)]">
                          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                            <path d="M20 7h-4.2A3 3 0 1 0 12 4.4 3 3 0 1 0 8.2 7H4v5h16V7Z" strokeWidth="1.8" strokeLinejoin="round" />
                            <path d="M5 12v7h14v-7M12 7v12" strokeWidth="1.8" strokeLinecap="round" />
                          </svg>
                        </div>
                        <div>
                          <h2 className="text-2xl font-extrabold">{category.title}</h2>
                          <p className="mt-2 leading-relaxed text-[var(--color-text-secondary)]">
                            {category.description}
                          </p>
                        </div>
                      </div>

                      {categoryProducts.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                          {categoryProducts.map((product) => (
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
                      ) : (
                        <div className="rounded-lg bg-[var(--color-bg-primary)] p-6 text-center">
                          <p className="text-[var(--color-text-secondary)]">
                            Send me a link or screenshot and I&apos;ll check it for you.
                          </p>
                          <Link href={siteConfig.routes.contact} className="btn-primary mt-4 inline-flex items-center gap-2">
                            Ask on WeChat
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </Link>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="soft-panel p-10 text-center text-[var(--color-text-secondary)]">
                Categories coming soon. Send me a link or screenshot on WeChat.
              </div>
            )}
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="mx-auto grid max-w-6xl gap-5 px-4 md:grid-cols-2">
            <div className="soft-panel bg-[var(--color-bg-mint)] p-6">
              <h2 className="mb-3 text-xl font-extrabold">Supported platforms</h2>
              <p className="leading-relaxed text-[var(--color-text-secondary)]">
                I can manually check Taobao, Tmall, JD.com, Xiaohongshu-inspired shops, Pinduoduo when suitable, official Chinese brand stores, and local delivery options.
              </p>
            </div>
            <div className="soft-panel bg-[var(--color-bg-soft-red)] p-6">
              <h2 className="mb-3 text-xl font-extrabold">Not supported / not guaranteed</h2>
              <p className="leading-relaxed text-[var(--color-text-secondary)]">
                {siteConfig.notSupported.join(", ")}. I also do not provide standalone money transfer, remittance, or currency exchange services.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-6xl px-4">
            <div className="soft-panel grid gap-6 bg-[var(--color-bg-mint)] p-6 md:grid-cols-[1fr_auto_auto] md:items-center">
              <div>
                <h2 className="text-2xl font-extrabold">Can&apos;t find what you need?</h2>
                <p className="mt-1 text-[var(--color-text-secondary)]">
                  Send me a link, screenshot, or your request on WeChat.
                </p>
              </div>
              <img
                src={siteConfig.wechat.qrImagePath}
                alt="WeChat QR code"
                className="mx-auto h-36 w-36 rounded-lg bg-white object-contain p-2"
              />
              <div className="text-center md:text-left">
                <p className="text-sm font-bold text-[var(--color-text-secondary)]">WeChat ID</p>
                <p className="font-mono text-3xl font-extrabold text-[var(--color-wechat)]">
                  {siteConfig.wechat.id}
                </p>
                <CopyWechatButton variant="outline" size="md" className="mt-4 w-full" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
