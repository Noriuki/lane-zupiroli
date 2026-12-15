import Image from "next/image";
import Card from "./card";

const GITHUB_AVATAR_URL = "https://avatars.githubusercontent.com/u/43408440?v=4";

export default function PhotoCard() {
  return (
    <Card index={1} glow className="grid place-items-center p-4 md:p-6">
      <div className="avatar relative aspect-square w-28 md:w-[min(100%,13rem)]">
        <Image
          priority
          width={220}
          height={220}
          src={GITHUB_AVATAR_URL}
          alt="Foto de Lane Zupiroli"
          className="avatar-photo relative z-10 h-full w-full rounded-full border-4 border-surface object-cover"
        />
      </div>
    </Card>
  );
}
