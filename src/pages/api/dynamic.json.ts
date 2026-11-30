import { getCollection } from "astro:content";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import {
	dynamicSearchText,
	dynamicSlug,
	sortDynamics,
} from "@/utils/dynamic-utils";

const markdownImagePattern = /!\[([^\]]*)\]\((\S+?)(?:\s+["']([^"']*)["'])?\)/g;

/** 动态集合根目录，相对本文件（src/pages/api/） */
const DYNAMIC_BASE = "../../content/dynamic/";

/**
 * 动态正文里的本地图片按需登记：
 * 不写 eager，只有正文真正引用到的图片才会进入构建产物。
 * 新增图片无需改代码，只要文件落在 src/content/dynamic/img/ 下且扩展名在此列表内。
 */
const imageLoaders = import.meta.glob<string>(
	"../../content/dynamic/img/**/*.{jpg,jpeg,png,webp,avif,gif,svg}",
	{ query: "?url", import: "default" },
);

/** 同一条图片被多条动态重复引用时只解析一次 */
const imageCache = new Map<string, string>();

function safeDecode(value: string): string {
	try {
		return decodeURI(value);
	} catch {
		return value;
	}
}

/** 合并 ./ 与 ../，输出 POSIX 风格相对路径 */
function normalizePath(path: string): string {
	const segments: string[] = [];
	for (const segment of path.split("/")) {
		if (!segment || segment === ".") continue;
		if (segment === "..") {
			segments.pop();
			continue;
		}
		segments.push(segment);
	}
	return segments.join("/");
}

/** 取 md 文件所在目录（含结尾斜杠），用于相对本文件解析图片 */
function entryDirectory(id: string): string {
	const clean = safeDecode(id)
		.replace(/\\/g, "/")
		.replace(/\.(md|mdx|markdown)$/i, "");
	const slash = clean.lastIndexOf("/");
	return slash === -1 ? "" : clean.slice(0, slash + 1);
}

/**
 * 把正文图片路径解析成构建后可访问的资源 URL。
 * 外链、data URI、以 / 开头的公共路径原样返回；
 * 相对路径按 md 文件所在目录解析后查 glob 表，查不到时告警并保留原值。
 */
async function resolveImageSrc(src: string, entryId: string): Promise<string> {
	const trimmed = src.trim().replace(/^<|>$/g, "");
	if (!trimmed) return trimmed;

	const isPublicOrRemote =
		/^[a-z][a-z0-9+.-]*:/i.test(trimmed) ||
		trimmed.startsWith("//") ||
		trimmed.startsWith("/");
	if (isPublicOrRemote) return trimmed;

	const cacheKey = `${entryId}\u0000${trimmed}`;
	const cached = imageCache.get(cacheKey);
	if (cached) return cached;

	const relative = safeDecode(trimmed).replace(/\\/g, "/");
	const key = DYNAMIC_BASE + normalizePath(entryDirectory(entryId) + relative);
	const loader = imageLoaders[key];

	if (!loader) {
		console.warn(
			`[dynamic] 找不到图片 "${src}"（${entryId}）。请确认文件在 src/content/dynamic/img/ 下，或改用 public 下的绝对路径。`,
		);
		return trimmed;
	}

	const url = await loader();
	imageCache.set(cacheKey, url);
	return url;
}

export async function GET(): Promise<Response> {
	const processor = await createMarkdownProcessor();
	const dynamics = sortDynamics(await getCollection("dynamic"));
	const data = await Promise.all(
		dynamics.map(async (entry) => {
			const rawImages: Array<{ alt: string; src: string; title?: string }> = [];
			const markdown = (entry.body || "").replace(
				markdownImagePattern,
				(_match, alt: string, src: string, title?: string) => {
					rawImages.push({ alt, src, ...(title ? { title } : {}) });
					return "";
				},
			);
			const images = await Promise.all(
				rawImages.map(async (image) => ({
					...image,
					src: await resolveImageSrc(image.src, entry.id),
				})),
			);
			const rendered = await processor.render(markdown);

			return {
				id: dynamicSlug(entry.id),
				published: entry.data.published.getTime(),
				html: rendered.code,
				images,
				searchText: dynamicSearchText(entry),
				pinned: entry.data.pinned || false,
				location: entry.data.location.trim(),
			};
		}),
	);

	return new Response(JSON.stringify(data), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
		},
	});
}
