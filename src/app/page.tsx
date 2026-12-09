import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";

const profile = {
  name: "조은일",
  bio: "개발자. 언제나 개발이지요",
  imageSrc: "/1.jpg",
};

const links = [
  { title: "깃허브", url: "https://github.com/nilili000", icon: "github" },
  { title: "블로그", url: "https://blog.naver.com/wh21c", icon: "blog" },
  { title: "이메일", url: "mailto:wildtess21c@gmail.com", icon: "mail" },
] as const;

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-7 pb-20 pt-6 sm:px-6">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <ProfileHeader {...profile} />
      <ul className="mt-12 flex flex-col gap-5">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
