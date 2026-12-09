import { links, type ClickCounts, type LinkId } from "@/lib/links";
import { getClicksCollection } from "@/lib/mongodb";

// 배포 환경의 설정 문제를 찾기 위한 원인 구분입니다. 접속 정보는 담지 않습니다.
function failureReason(error: unknown) {
  if (!process.env.MONGODB_URI) return "ENV_MISSING";
  const name = error instanceof Error ? error.name : "";
  if (name === "MongoParseError") return "BAD_URI";
  if (name === "MongoServerSelectionError") return "CONNECT_FAILED";
  if ((error as { code?: unknown })?.code === 8000) return "AUTH_FAILED";
  return "UNKNOWN";
}

function isLinkId(value: unknown): value is LinkId {
  return links.some((link) => link.id === value);
}

// 모든 링크의 클릭 수를 한 번에 돌려줍니다.
export async function GET() {
  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find().toArray();
    const counts: ClickCounts = {};
    for (const doc of docs) {
      if (isLinkId(doc._id)) counts[doc._id] = doc.count;
    }
    return Response.json(counts);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "클릭 수를 읽지 못했습니다.", reason: failureReason(error) }, { status: 500 });
  }
}

// 링크 하나의 클릭 수를 1 늘립니다.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const id: unknown = body?.id;
  if (!isLinkId(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    const doc = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ count: doc?.count ?? 0 });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다.", reason: failureReason(error) }, { status: 500 });
  }
}
