import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

/**
 * MongoDB 클라이언트를 반환합니다.
 * MONGODB_URI가 설정되지 않았으면 null을 반환해 DB 없이도 페이지가 동작하게 합니다.
 */
export function getMongoClient(): Promise<MongoClient> | null {
  if (!uri) return null;

  // 개발 모드에서 HMR로 연결이 계속 생성되지 않도록 전역에 캐시
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  return global._mongoClientPromise;
}

export const DB_NAME = process.env.MONGODB_DB ?? "linknamu";
export const CLICKS_COLLECTION = "clicks";
