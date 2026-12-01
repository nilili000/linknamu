import { NextResponse } from "next/server";
import { getMongoClient, DB_NAME, CLICKS_COLLECTION } from "@/lib/mongodb";
import { profile } from "@/data/profile";

export const dynamic = "force-dynamic";

type ClickDoc = { _id: string; count: number };

const validIds = new Set(profile.links.map((l) => l.id));

// GET /api/clicks → { counts: { [linkId]: number } }
export async function GET() {
  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return NextResponse.json({ counts: {}, enabled: false });
  }

  try {
    const client = await clientPromise;
    const docs = await client
      .db(DB_NAME)
      .collection<ClickDoc>(CLICKS_COLLECTION)
      .find({})
      .toArray();

    const counts: Record<string, number> = {};
    for (const doc of docs) counts[doc._id] = doc.count;
    return NextResponse.json({ counts, enabled: true });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ counts: {}, enabled: false }, { status: 500 });
  }
}

// POST /api/clicks  body: { id: string } → 해당 링크 클릭 수 +1
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return NextResponse.json({ ok: false, enabled: false });
  }

  try {
    const client = await clientPromise;
    const result = await client
      .db(DB_NAME)
      .collection<ClickDoc>(CLICKS_COLLECTION)
      .findOneAndUpdate(
        { _id: id },
        { $inc: { count: 1 } },
        { upsert: true, returnDocument: "after" }
      );
    return NextResponse.json({ ok: true, count: result?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
