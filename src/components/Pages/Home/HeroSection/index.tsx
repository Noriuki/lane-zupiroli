// Components
import SocialLinks from "@/components/Common/SocialLinks";
import Section from "@/components/Layout/Section";
import FadeInOnView from "@/components/Common/FadeInOnView";
import Image from "next/image";

const GITHUB_AVATAR_URL = "https://avatars.githubusercontent.com/u/43408440?v=4";

export default function HeroSection() {
  return (
    <Section id="about">
      <FadeInOnView className="w-full max-w-2xl mx-auto text-center">
        <div className="flex justify-center">
          <div className="relative rounded-full overflow-hidden ring-2 ring-accent/70">
            <Image
              priority
              width={200}
              height={200}
              alt="Lane Zupiroli"
              src={GITHUB_AVATAR_URL}
              sizes="(max-width: 768px) 112px, 200px"
              className="w-28 h-28 md:w-[200px] md:h-[200px] rounded-full object-cover"
            />
          </div>
        </div>
        <div className="space-y-2 mt-6 md:mt-8">
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tight gradient-text">Lane Zupiroli</h1>
          <h2 className="text-lg md:text-xl lg:text-2xl text-zinc-400 font-light">Full Stack Developer</h2>
        </div>
        <p className="text-sm md:text-base text-zinc-500 leading-relaxed mt-6 max-w-2xl mx-auto">
          Desenvolvo aplicações web & mobile de ponta a ponta, do front ao back. Foco em código limpo, boas práticas e
          entregas que fazem diferença para o usuário.
        </p>
        <div className="mt-8">
          <SocialLinks />
        </div>
      </FadeInOnView>
    </Section>
  );
}
