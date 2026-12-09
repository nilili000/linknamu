import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";

const profile = {
  name: "조은일",
  bio: "개발자. 언제나 개발이지요",
  imageSrc: "/1.jpg",
};

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-7 pb-20 pt-6 sm:px-6">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <ProfileHeader {...profile} />
      <LinkList />
    </main>
  );
}
