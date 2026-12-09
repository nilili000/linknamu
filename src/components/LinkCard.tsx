type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-xl border border-gray-300 px-5 py-4 text-center font-medium transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-700 dark:hover:bg-gray-900"
    >
      {title}
    </a>
  );
}
