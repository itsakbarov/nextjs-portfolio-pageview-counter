import { notFound } from "next/navigation";
import { allProjects } from "contentlayer/generated";
import { Mdx } from "@/app/components/mdx";
import { Header } from "./header";
import "./mdx.css";
import { ReportView } from "./view";
import { Redis } from "@upstash/redis";

export const dynamic = "force-dynamic";

type Props = {
  params: {
    slug: string;
  };
};

export default async function PostPage({ params }: Props) {
  const slug = params?.slug;
  const project = allProjects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  let views = 0;
  try {
    const redis = Redis.fromEnv();
    views =
      (await redis.get<number>(["pageviews", "projects", slug].join(":"))) ?? 0;
  } catch {
    views = 0;
  }

  return (
    <div className="min-h-screen bg-black">
      <Header project={project} views={views} />
      <ReportView slug={project.slug} />

      <article className="px-6 py-16 mx-auto max-w-2xl prose prose-invert prose-zinc prose-quoteless">
        <Mdx code={project.body.code} />
      </article>
    </div>
  );
}
