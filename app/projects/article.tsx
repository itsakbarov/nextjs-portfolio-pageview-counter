import type { Project } from "@/.contentlayer/generated";
import Link from "next/link";
import { Eye, ArrowUpRight, ExternalLink } from "lucide-react";

type Props = {
	project: Project;
	views: number;
};
// it will save if user stays idle for 3 secs
export const Article: React.FC<Props> = ({ project, views }) => {
	return (
		<Link href={}>
			<article className="p-5 md:p-6 group">
				{/* Top row */}
				<div className="flex justify-between gap-2 items-center mb-3">
					<span className="text-xs font-mono text-zinc-500">
						{project.date ? (
							<time dateTime={new Date(project.date).toISOString()}>
								{Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
									new Date(project.date),
								)}
							</time>
						) : (
							<span className="text-amber-500/60">Coming soon</span>
						)}
					</span>
					<span className="flex items-center gap-1 text-zinc-600 text-xs group-hover:text-zinc-400 transition-colors">
						<Eye className="w-3.5 h-3.5" />
						{Intl.NumberFormat("en-US", { notation: "compact" }).format(views)}
					</span>
				</div>

				{/* Title */}
				<div className="flex items-start justify-between gap-2">
					<h2 className="text-lg md:text-xl font-semibold text-zinc-200 group-hover:text-white transition-colors duration-200 font-display leading-tight">
						{project.title}
					</h2>
					<ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-0.5" />
				</div>

				{/* Description */}
				<p className="mt-2 text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors duration-200 leading-relaxed line-clamp-2">
					{project.description}
				</p>

				{/* Links row */}
				{(project.url || project.repository) && (
					<div className="mt-4 flex items-center gap-3">
						{project.url && (
							<span className="text-xs text-zinc-600 group-hover:text-zinc-500 flex items-center gap-1 transition-colors">
								<ExternalLink className="w-3 h-3" />
								{project.url.replace(/^https?:\/\//, "").split("/")[0]}
							</span>
						)}
						{project.repository && (
							<span className="text-xs text-zinc-600 group-hover:text-zinc-500 flex items-center gap-1 transition-colors">
								<span className="font-mono">github</span>
							</span>
						)}
					</div>
				)}
			</article>
		</Link>
	);
};