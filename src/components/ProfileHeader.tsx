import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 은은한 푸른 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-12px_rgba(60,80,130,0.45),0_4px_12px_-4px_rgba(60,80,130,0.2)] ring-1 ring-white/80 dark:bg-white/10 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] dark:ring-white/10">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={256}
          height={256}
          priority
          unoptimized={image.endsWith(".svg") || image.startsWith("http")}
          className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
        />
      </div>
      <h1 className="mt-6 text-[1.625rem] font-bold tracking-tight text-slate-900 dark:text-slate-50">
        {name}
      </h1>
      <p className="mt-2 max-w-[20rem] text-[0.9375rem] [text-wrap:balance] leading-relaxed text-slate-500 dark:text-slate-400">
        {bio}
      </p>
    </header>
  );
}
