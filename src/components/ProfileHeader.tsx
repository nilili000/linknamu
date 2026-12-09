import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({
  name,
  bio,
  imageSrc,
}: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={imageSrc}
        alt={`${name} 프로필 사진`}
        width={112}
        height={112}
        loading="eager"
        className="h-28 w-28 rounded-full object-cover shadow-sm ring-1 ring-black/5 dark:ring-white/10"
      />
      <h1 className="mt-5 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] text-neutral-500 dark:text-neutral-400">
        {bio}
      </p>
    </header>
  );
}
