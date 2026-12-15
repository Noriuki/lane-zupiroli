import type { IDevToPost } from "@/services/dev-to";
import Card from "./card";

const dateFormat = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", year: "numeric" });

export default function PostCard({ post }: { post: IDevToPost }) {
  return (
    <Card index={5} tone="pink" className="p-5 md:p-6">
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col justify-between gap-6"
      >
        <p className="text-sm text-muted">
          Último post, <time dateTime={post.published_at}>{dateFormat.format(new Date(post.published_at))}</time>
        </p>
        <p className="text-base font-semibold leading-snug group-hover:text-tone-pink md:text-lg">{post.title}</p>
      </a>
    </Card>
  );
}
