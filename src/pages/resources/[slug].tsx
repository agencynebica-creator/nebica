
import { GetStaticPaths, GetStaticProps } from "next";
import Page from '@/components/page';
import Link from "next/link";
import resources, { Resource } from "@/constants/Resources";
import SeoHead from "@/components/seohead";
import Footer from "@/components/footer";

interface ResourcePageProps {
  resource: Resource;
}

export default function ResourceDetail({
  resource,
}: ResourcePageProps) {
  const relatedResources = resources
    .filter(
      (item) =>
        item.slug !== resource.slug &&
        item.category === resource.category
    )
    .slice(0, 3);

  const toc = resource.content.map((section, index) => ({
    id: `section-${index}`,
    title: section.heading,
  }));

  return (
    <Page
      head={
        <SeoHead
          title={`${resource.title} | Nebica`}
          description={resource.description}
        />
      }
    >


      <main className="bg-white min-h-screen">
        {/* Hero */}
        <section className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-slate-900">
                {resource.title}
              </h1>
            </div>
          </div>
        </section>

        {/* Article */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,760px)] gap-12 lg:gap-20">

            {/* Table of contents */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">
                  In this article
                </p>

                <nav className="border-l border-gray-200 space-y-4">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block pl-4 text-sm text-gray-500 hover:text-blue-600 hover:border-l-2 hover:border-blue-600 -ml-px transition"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>

                <div className="mt-12 rounded-2xl bg-slate-900 p-6 text-white">
                  <p className="text-lg font-bold">
                    Need the right remote talent?
                  </p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Let Nebica help you build a reliable remote team.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block mt-5 text-sm font-semibold text-blue-300 hover:text-white"
                  >
                    Talk to our team →
                  </Link>
                </div>
              </div>
            </aside>

            {/* Article content */}
            <article className="min-w-0">
              <div className="mb-10 rounded-2xl bg-blue-50 border border-blue-100 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
                  Key takeaway
                </p>
                <p className="text-lg sm:text-xl leading-relaxed text-slate-800 font-medium">
                  {resource.description}
                </p>
              </div>

              <div className="prose prose-lg prose-slate max-w-none
                prose-headings:font-bold
                prose-headings:tracking-tight
                prose-h2:text-2xl
                prose-p:leading-8
                prose-p:text-slate-600
                prose-li:text-slate-600
                prose-strong:text-slate-900
                prose-a:text-blue-600">

                {resource.content.map((section, index) => (
                  <section
                    key={index}
                    id={`section-${index}`}
                    className="mb-14 scroll-mt-24"
                  >
                    <h2>{section.heading}</h2>

                    {section.paragraphs.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}

                    {section.bullets && (
                      <ul>
                        {section.bullets.map((bullet, i) => (
                          <li key={i}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* Article CTA */}
              {/* Related Resources */}
              {relatedResources.length > 0 && (
                <section className="mt-20 pt-12 border-t border-slate-200">
                  <div className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-600">
                      Continue reading
                    </p>

                    <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                      Related resources
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      Explore more insights and practical guides.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {relatedResources.map((item, index) => (
                      <Link
                        key={item.slug}
                        href={`/resources/${item.slug}`}
                        className="group flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 hover:border-blue-200 hover:bg-slate-50 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600 font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          {String(index + 1).padStart(2, "0")}
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                            {item.category}
                          </span>

                          <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors">
                            {item.title}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-slate-500 line-clamp-2">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex-shrink-0 flex items-center justify-between sm:justify-center gap-2 text-sm font-semibold text-blue-600">
                          <span>Read more</span>
                          <span className="group-hover:translate-x-1 transition-transform">
                            →
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-7 text-center sm:text-right">
                    <Link
                      href="/resource"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                    >
                      Explore all resources
                      <span>→</span>
                    </Link>
                  </div>
                </section>
              )}
            </article>
          </div>
        </section>

        {/* Related resources */}

      </main>
      <Footer />
    </Page>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: resources.map((resource) => ({
    params: { slug: resource.slug },
  })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const resource = resources.find(
    (item) => item.slug === params?.slug
  );

  if (!resource) {
    return { notFound: true };
  }

  return {
    props: { resource },
  };
};
