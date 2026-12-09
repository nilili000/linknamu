// 화면과 클릭 수 API가 함께 쓰는 링크 목록입니다.
// id는 클릭 수를 저장하는 키이므로, 제목이나 주소를 바꿔도 그대로 두세요.
export const links = [
  { id: "github", title: "깃허브", url: "https://github.com/nilili000" },
  { id: "blog", title: "블로그", url: "https://blog.naver.com/wh21c" },
  { id: "mail", title: "이메일", url: "mailto:wildtess21c@gmail.com" },
] as const;

export type LinkId = (typeof links)[number]["id"];
export type ClickCounts = Partial<Record<LinkId, number>>;
