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
        className="h-28 w-28 rounded-full object-cover shadow-[0_16px_32px_-12px_rgba(154,72,40,0.45),0_4px_10px_rgba(154,72,40,0.15)] ring-4 ring-white/80 dark:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.8)] dark:ring-white/15"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] text-stone-600 dark:text-stone-300">
        {bio}
      </p>
    </header>
  );
}
