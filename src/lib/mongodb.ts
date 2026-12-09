import { MongoClient } from "mongodb";

// 요청마다 새로 접속하지 않도록 연결을 재사용합니다.
const globalForMongo = globalThis as unknown as {
  mongoClient?: Promise<MongoClient>;
};

export async function getClicksCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 없습니다.");

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  })
    .connect()
    .catch((error) => {
      globalForMongo.mongoClient = undefined; // 다음 요청에서 다시 시도
      throw error;
    });

  const client = await globalForMongo.mongoClient;
  return client
    .db("linknamu")
    .collection<{ _id: string; count: number }>("clicks");
}
