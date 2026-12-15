import type { CSSProperties } from "react";
import projects from "@/data/projects.json";
import { getLatestPosts } from "@/services/dev-to";
import { getGithubProfile } from "@/services/github";
import { getPlace } from "@/services/weather";
import ContactCard from "./__components__/contact-card";
import GithubCard from "./__components__/github-card";
import IntroCard from "./__components__/intro-card";
import PhotoCard from "./__components__/photo-card";
import PlaceCard from "./__components__/place-card";
import PostCard from "./__components__/post-card";
import PostList from "./__components__/post-list";
import ProjectCard from "./__components__/project-card";
import SpotlightGrid from "./__components__/spotlight-grid";
import StackCard from "./__components__/stack-card";

// Tamanhos alternados para o bento não virar uma grade de blocos iguais.
const projectSpans = ["xl:col-span-2", "", "", "", "", "xl:col-span-2"];

export default async function Home() {
  const [posts, profile] = await Promise.all([getLatestPosts("noriuki", 7, 1), getGithubProfile("Noriuki")]);
  const place = await getPlace(profile?.location ?? null);
  // O mais recente fica em destaque no bento; os seguintes vão para a lista.
  const [latestPost, ...olderPosts] = posts;

  return (
    <main className="mx-auto max-w-page px-4 py-6 sm:px-6 md:py-10">
      <SpotlightGrid className="grid grid-flow-row-dense auto-rows-[minmax(11rem,auto)] grid-cols-2 gap-3 md:auto-rows-[minmax(12rem,auto)] lg:grid-cols-[minmax(0,0.7fr)_repeat(3,minmax(0,1fr))] md:gap-4">
        <IntroCard />
        <PhotoCard />
        <PlaceCard location={profile?.location ?? null} place={place} />
        {profile ? <GithubCard profile={profile} /> : null}
        <StackCard />
        {latestPost ? <PostCard post={latestPost} /> : null}
      </SpotlightGrid>

      <h2
        id="projetos"
        className="card-in mb-4 mt-14 text-3xl font-semibold tracking-tight md:text-4xl"
        style={{ "--i": 6 } as CSSProperties}
      >
        Projetos
      </h2>
      <SpotlightGrid className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-4">
        {projects.map((project, i) => (
          <ProjectCard key={project.url} project={project} index={7 + i} className={projectSpans[i] ?? ""} />
        ))}
      </SpotlightGrid>

      {olderPosts.length > 0 ? (
        <>
          <div className="mb-4 mt-14 flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="posts" className="text-3xl font-semibold tracking-tight md:text-4xl">
              Posts
            </h2>
            <a
              href="https://dev.to/noriuki"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted underline-offset-4 hover:text-text hover:underline"
            >
              Ver todos no Dev.to
            </a>
          </div>
          <SpotlightGrid className="grid grid-cols-1">
            <PostList posts={olderPosts} index={7 + projects.length} />
          </SpotlightGrid>
        </>
      ) : null}

      <SpotlightGrid className="mt-14 grid grid-cols-1">
        <ContactCard index={8 + projects.length} />
      </SpotlightGrid>
      <footer className="py-8 text-center text-sm text-muted">Lane Zupiroli</footer>
    </main>
  );
}
