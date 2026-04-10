import Link from "next/link";
import React from "react";
import { allProjects } from "contentlayer/generated";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { Article } from "./article";
import { Redis } from "@upstash/redis";
import { Eye, ArrowUpRight, Folder } from "lucide-react";
import Particles from "../components/particles";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  let views: Record<string, number> = {};

  try {
    const redis = Redis.fromEnv();
    views = (
      await redis.mget<number[]>(
        ...allProjects.map((p) => ["pageviews", "projects", p.slug].join(":")),
      )
    ).reduce((acc, v, i) => {
      acc[allProjects[i].slug] = v ?? 0;
      return acc;
    }, {} as Record<string, number>);
  } catch {
    // Redis not configured in dev
    views = allProjects.reduce((acc, p) => {
      acc[p.slug] = 0;
      return acc;
    }, {} as Record<string, number>);
  }

  const featured = allProjects.find((project) => project.slug === "unkey");
  const top2 = allProjects.find((project) => project.slug === "planetfall");
  const top3 = allProjects.find((project) => project.slug === "highstorm");

  const featuredProject = featured ?? allProjects[0];
  const secondProject = top2 ?? allProjects[1];
  const thirdProject = top3 ?? allProjects[2];

  const sorted = allProjects
    .filter((p) => p.published)
    .filter(
      (project) =>
        project.slug !== featuredProject?.slug &&
        project.slug !== secondProject?.slug &&
        project.slug !== thirdProject?.slug,
    )
    .sort(
      (a, b) =>
        new Date(b.date ?? Number.POSITIVE_INFINITY).getTime() -
        new Date(a.date ?? Number.POSITIVE_INFINITY).getTime(),
    );

  return (
    <div className="relative min-h-screen bg-black">
      {/* Background effects */}
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none blur-3xl" />
      <Particles
        className="fixed inset-0 -z-10"
        quantity={40}
        staticity={80}
        ease={100}
      />

      <Navigation />

      <div className="relative z-10 pb-24">
        {/* Header Section */}
        <div className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Folder className="w-4 h-4 text-zinc-500" />
              <span className="text-xs text-zinc-500 font-mono tracking-wider uppercase">
                Work & Projects
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold font-display tracking-tight text-white mb-4">
              Things I've{" "}
              <span className="gradient-text-blue">Built</span>
            </h1>

            <p className="text-base text-zinc-400 leading-relaxed max-w-xl">
              A collection of open-source projects, tools, and experiments spanning
              web development, infrastructure, and developer experience.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

        <div className="px-6 pt-16 mx-auto max-w-7xl space-y-16">
          {/* Featured + Top 2 Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Featured project — spans full height */}
            {featuredProject && (
              <Card>
                <Link href={`/projects/${featuredProject.slug}`}>
                  <article className="relative w-full h-full p-6 md:p-8 min-h-[320px] flex flex-col">
                    {/* Top bar */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 text-[10px] font-mono font-medium rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-widest">
                          Featured
                        </span>
                        {featuredProject.date && (
                          <time
                            dateTime={new Date(featuredProject.date).toISOString()}
                            className="text-xs text-zinc-500"
                          >
                            {Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
                              new Date(featuredProject.date),
                            )}
                          </time>
                        )}
                      </div>
                      <span className="flex items-center gap-1 text-xs text-zinc-600">
                        <Eye className="w-3.5 h-3.5" />
                        {Intl.NumberFormat("en-US", { notation: "compact" }).format(
                          views[featuredProject.slug] ?? 0,
                        )}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 group-hover:text-white font-display tracking-tight mb-4">
                        {featuredProject.title}
                      </h2>
                      <p className="text-zinc-400 group-hover:text-zinc-300 leading-relaxed">
                        {featuredProject.description}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 flex items-center gap-2 text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">
                      Read case study
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </article>
                </Link>
              </Card>
            )}

            {/* Top 2 stacked */}
            <div className="flex flex-col gap-6">
              {[secondProject, thirdProject].filter(Boolean).map((project) => project && (
                <Card key={project.slug}>
                  <Article project={project} views={views[project.slug] ?? 0} />
                </Card>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

          {/* More Projects grid — masonry-like 3 columns */}
          {sorted.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-zinc-300 mb-6 flex items-center gap-2">
                <span className="w-4 h-px bg-zinc-600" />
                More Projects
                <span className="text-zinc-600 font-normal text-sm">({sorted.length})</span>
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {sorted.map((project) => (
                  <Card key={project.slug}>
                    <Article project={project} views={views[project.slug] ?? 0} />
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
