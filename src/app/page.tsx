import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

// wireframe.png 레이아웃: 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 세로 목록
export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[26rem] flex-col items-center gap-12 px-6 pb-20 pt-24 sm:gap-14 sm:pt-28">
      <ThemeToggle />

      {/* 상단: 원형 프로필 사진, 이름, 한 줄 소개 */}
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

      {/* 하단: 링크 카드 목록 */}
      <LinkList links={profile.links} />
    </main>
  );
}
