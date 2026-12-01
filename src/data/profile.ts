export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값입니다. 나중에 진짜 내용으로 바꾸세요.
// 프로필 사진은 public/ 폴더에 넣고 image 경로를 바꾸면 됩니다.
export const profile: Profile = {
  name: "조은일",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/car.jpg",
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/nilili000" },
    { id: "blog", title: "블로그", url: "https://blog.naver.com/wh21c" },
    { id: "email", title: "이메일", url: "mailto:wildtess21c@gmail.com" },
    { id: "instagram", title: "인스타그램", url: "https://instagram.com/the_ja_guesthouse" },
  ],
};
