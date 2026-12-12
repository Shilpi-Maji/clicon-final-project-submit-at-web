import { notFound } from "next/navigation";
import { articles, BlogArticle } from "@/components/Editorial";

export function generateStaticParams() {
  return articles.map(({ id }) => ({ slug: id }));
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = articles.find((item) => item.id === slug);

  if (!article) notFound();

  return <BlogArticle article={article} />;
}
