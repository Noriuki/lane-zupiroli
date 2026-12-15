import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { IDevToPost } from "@/services/dev-to";
import Card from "./card";

const dateFormat = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", year: "numeric" });

export default function PostList({ posts, index }: { posts: IDevToPost[]; index: number }) {
  return (
    <Card index={index} tone="pink" className="col-span-full">
      <ul className="divide-y divide-line">
        {posts.map((post) => (
          <li key={post.id}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center p-6 md:px-8"
            >
              {post.cover_image ? (
                // Espaço que abre no hover e empurra o texto para a direita.
                <span className="post-thumb-slot hidden md:block" aria-hidden="true">
                  <Image
                    src={post.cover_image}
                    alt=""
                    width={1000}
                    height={420}
                    sizes="12rem"
                    className="post-thumb w-48 max-w-none rounded-xl border border-line shadow-xl shadow-black/50"
                  />
                </span>
              ) : null}
              <div className="flex flex-1 flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8">
                <div>
                  <h3 className="text-lg font-semibold leading-snug group-hover:text-tone-pink md:text-xl">
                    {post.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 max-w-2xl text-muted">{post.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {post.tag_list.slice(0, 3).map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[color-mix(in_srgb,var(--tone)_25%,transparent)] bg-[color-mix(in_srgb,var(--tone)_10%,transparent)] px-3 py-0.5 text-sm text-text/90"
                      >
                        #{tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-sm text-muted md:flex-col md:items-end">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="hidden h-6 w-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-tone-pink md:block"
                  />
                  <p className="md:text-right">
                    <time dateTime={post.published_at}>{dateFormat.format(new Date(post.published_at))}</time>
                    <span className="md:hidden"> · </span>
                    <span className="md:block">{post.reading_time_minutes} min de leitura</span>
                  </p>
                </div>
              </div>
              <span className="sr-only">Abre o post no Dev.to em nova aba</span>
            </a>
          </li>
        ))}
      </ul>
    </Card>
  );
}
