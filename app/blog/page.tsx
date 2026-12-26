import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getAllPosts, getCategories, formatDate, lastUpdated, CATEGORY_NAMES } from "@/lib/blog";

import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { Phrase } from "@/components/ui/Phrase";
export const metadata: Metadata = {
  title: "ブログ｜MEO・SEO・Web集客の最新情報｜株式会社サイプレス",
  description:
    "株式会社サイプレスのブログ。MEO対策・SEO対策・AIO対策・ホームページ制作に関する最新情報・ノウハウ・事例を発信しています。",
  openGraph: {
    title: "ブログ｜MEO・SEO・Web集客の最新情報｜株式会社サイプレス",
    description:
      "MEO・SEO・AIO・Web集客の最新ノウハウを発信するサイプレス公式ブログ。",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/hero.jpg", width: 1774, height: 887, alt: "株式会社サイプレス" }],
  },
  alternates: { canonical: "https://www.cypress-all.co.jp/blog" },
};

/** 2026-12-07 から毎日の記事は Vercel Blob に入る → 1時間ごとに描き直す（公開の直後は Cron が描き直しを指示する） */
export const revalidate = 3600;

export default async function BlogPage() {
  const posts = await getAllPosts();
  const categories = await getCategories();

  return (
    <>
      <Header />
      <main style={{ background: "#ffffff", minHeight: "100vh" }}>
        {/* Hero */}
        <section data-page-hero
          style={{
            background: "#f0f1f2",
            paddingTop: "128px",
            paddingBottom: "48px",
          }}
        >
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              padding: "0 24px",
            }}
          >
            <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "ブログ" }]} />
            <nav
              style={{
                fontSize: "12px",
                color: "#9ca3af",
                marginBottom: "24px",
              }}
            >
              <Link href="/" style={{ color: "#9ca3af", textDecoration: "none" }}>
                ホーム
              </Link>
              <span style={{ margin: "0 8px" }}>/</span>
              ブログ
            </nav>
            <p
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "0.25em",
                color: "#9ca3af",
                fontSize: "11px",
                marginBottom: "12px",
              }}
            >
              Blog
            </p>
            <h1
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px,4vw,44px)",
                color: "#333333",
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              <Phrase>ブログ</Phrase>
            </h1>
            <p
              style={{
                fontSize: "15px",
                lineHeight: "1.9",
                color: "#374151",
                marginTop: "16px",
                maxWidth: "560px",
              }}
            >
              MEO・SEO・AIO対策・ホームページ制作に関する最新情報、実践的なノウハウをお届けします。
            </p>
          </div>
        </section>

        <div
          style={{ maxWidth: "72rem", margin: "0 auto", padding: "64px 24px" }}
        >
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-16 lg:grid-cols-[minmax(0,1fr)_240px]">
            {/* Main content */}
            <div>
              {posts.length === 0 ? (
                <div
                  style={{
                    padding: "80px 0",
                    textAlign: "center",
                    color: "#9ca3af",
                  }}
                >
                  <p style={{ fontSize: "15px" }}>記事はまもなく公開されます。</p>
                </div>
              ) : (
                <div>
                  {posts.map((post) => (
                    <article
                      key={post.slug}
                      style={{
                        borderBottom: "1px solid #dde0e4",
                        paddingBottom: "40px",
                        marginBottom: "40px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                        <time
                          dateTime={lastUpdated(post)}
                          style={{
                            fontSize: "12px",
                            color: "#9ca3af",
                            fontFamily: "var(--font-display)",
                            letterSpacing: "0.05em",
                          }}
                        >
                          {formatDate(lastUpdated(post))}
                        </time>
                        {post.category && (
                          <Link
                            href={`/blog/category/${post.category}`}
                            style={{
                              fontSize: "11px",
                              padding: "2px 8px",
                              background: "#f0ede8",
                              color: "#374151",
                              textDecoration: "none",
                            }}
                          >
                            {CATEGORY_NAMES[post.category] || post.category}
                          </Link>
                        )}
                      </div>
                      <h2
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(16px,2vw,20px)",
                          color: "#333333",
                          fontWeight: 700,
                          lineHeight: 1.4,
                          marginBottom: "12px",
                        }}
                      >
                        <Link
                          href={`/blog/${post.slug}`}
                          style={{ textDecoration: "none", color: "inherit" }}
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p
                        style={{
                          fontSize: "14px",
                          color: "#374151",
                          lineHeight: "1.8",
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {post.description}
                      </p>
                      {post.tags.length > 0 && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "12px" }}>
                          {post.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              style={{
                                fontSize: "11px",
                                padding: "2px 8px",
                                border: "1px solid #dde0e4",
                                color: "#6b7280",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          marginTop: "16px",
                          fontSize: "13px",
                          color: "#333333",
                          textDecoration: "none",
                        }}
                      >
                        続きを読む
                        <svg
                          width="12"
                          height="12"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside style={{ position: "sticky", top: "88px" }}>
              {/* Categories */}
              <div style={{ marginBottom: "40px" }}>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    letterSpacing: "0.2em",
                    fontSize: "11px",
                    color: "#9ca3af",
                    marginBottom: "16px",
                  }}
                >
                  Categories
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "13px",
                    color: "#333333",
                    fontWeight: 700,
                    marginBottom: "12px",
                  }}
                >
                  <Phrase>カテゴリ</Phrase>
                </h3>
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/blog/category/${cat.slug}`}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "10px 0",
                        borderBottom: "1px solid #dde0e4",
                        fontSize: "13px",
                        color: "#374151",
                        textDecoration: "none",
                      }}
                    >
                      <span>{cat.name}</span>
                      <span style={{ color: "#9ca3af" }}>{cat.count}</span>
                    </Link>
                  ))
                ) : (
                  Object.entries(CATEGORY_NAMES).map(([slug, name]) => (
                    <Link
                      key={slug}
                      href={`/blog/category/${slug}`}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "10px 0",
                        borderBottom: "1px solid #dde0e4",
                        fontSize: "13px",
                        color: "#374151",
                        textDecoration: "none",
                      }}
                    >
                      <span>{name}</span>
                    </Link>
                  ))
                )}
              </div>

              {/* CTA box */}
              <div
                style={{
                  background: "#f0f1f2",
                  padding: "24px",
                  border: "1px solid #dde0e4",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "14px",
                    color: "#333333",
                    fontWeight: 700,
                    marginBottom: "10px",
                  }}
                >
                  無料相談受付中
                </p>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#374151",
                    lineHeight: "1.8",
                    marginBottom: "16px",
                  }}
                >
                  MEO・SEO・Web集客でお悩みの方、お気軽にご相談ください。
                </p>
                <Link
                  href="/contact"
                  style={{
                    display: "block",
                    textAlign: "center",
                    padding: "10px",
                    fontSize: "13px",
                    background: "#293540",
                    color: "#ffffff",
                    textDecoration: "none",
                  }}
                >
                  無料相談はこちら
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
