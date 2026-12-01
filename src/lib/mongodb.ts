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
    const promise = new MongoClient(uri).connect();
    // 연결에 실패하면 캐시를 비워, 다음 요청 때 다시 연결을 시도하게 한다
    promise.catch(() => {
      if (global._mongoClientPromise === promise) global._mongoClientPromise = undefined;
    });
    global._mongoClientPromise = promise;
  }
  return global._mongoClientPromise;
}

export const DB_NAME = process.env.MONGODB_DB ?? "linknamu";
export const CLICKS_COLLECTION = "clicks";
