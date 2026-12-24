// Jalankan: npx tsx src/lib/results.check.ts
import assert from "node:assert/strict";
import { GET, POST } from "@/app/api/results/route";

const basic = (u: string, p: string) => `Basic ${Buffer.from(`${u}:${p}`).toString("base64")}`;

async function main() {
  delete process.env.DATABASE_URL;
  delete process.env.ADMIN_USER;
  delete process.env.ADMIN_PASS;

  // 1. Env admin belum diset -> 500 (fail-closed)
  assert.equal((await GET(new Request("http://x/api/results"))).status, 500);

  process.env.ADMIN_USER = "admin";
  process.env.ADMIN_PASS = "rahasia";

  // 2. Tanpa / salah auth -> 401
  assert.equal((await GET(new Request("http://x/api/results"))).status, 401);
  assert.equal((await GET(new Request("http://x/api/results", { headers: { authorization: "Bearer abc" } }))).status, 401);
  assert.equal((await GET(new Request("http://x/api/results", { headers: { authorization: basic("admin", "salah") } }))).status, 401);
  assert.equal((await GET(new Request("http://x/api/results", { headers: { authorization: basic("lain", "rahasia") } }))).status, 401);

  // 3. Auth valid -> lolos auth dan lanjut ke cek DATABASE_URL (500)
  const okAuth = await GET(new Request("http://x/api/results", { headers: { authorization: basic("admin", "rahasia") } }));
  assert.equal(okAuth.status, 500);
  assert.match((await okAuth.json()).error, /DATABASE_URL/);

  // 3b. Query param tidak valid ditolak sebelum menyentuh DB
  assert.equal(
    (await GET(new Request("http://x/api/results?mode=lain", { headers: { authorization: basic("admin", "rahasia") } }))).status,
    400,
  );
  assert.equal(
    (await GET(new Request("http://x/api/results?detail=abc", { headers: { authorization: basic("admin", "rahasia") } }))).status,
    400,
  );
  assert.equal(
    (await GET(new Request("http://x/api/results?detail=0", { headers: { authorization: basic("admin", "rahasia") } }))).status,
    400,
  );

  // 4. Validasi POST (skor & detail salah)
  process.env.DATABASE_URL = "postgres://dummy";
  const post = (body: unknown) =>
    POST(
      new Request("http://x/api/results", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      }),
    );

  assert.equal((await post({ name: "Budi", label: "Tebak Arti", score: 11, total: 10 })).status, 400);
  assert.equal((await post({ name: "Budi", label: "", score: 8, total: 10, wrong: [] })).status, 400);
  assert.equal((await post({ name: "Budi", label: "Tebak Arti", score: 8, total: 1001 })).status, 400);
  assert.equal((await post({ name: "Budi", label: "Tebak Arti", score: 8, total: 10, wrong: "bukan-array" })).status, 400);
  assert.equal((await post({ name: "Budi", label: "Tebak Arti", score: 8, total: 10 })).status, 400);
  assert.equal(
    (await post({ name: "Budi", label: "Tebak Arti", score: 8, total: 10, wrong: [{ kanji: "", chosen: "x", correct: "y" }] })).status,
    400,
  );
  assert.equal(
    (await post({
      name: "Budi",
      label: "Tebak Arti",
      score: 8,
      total: 10,
      wrong: [
        { kanji: "一", chosen: "Dua", correct: "Satu" },
        { kanji: "一", chosen: "Tiga", correct: "Satu" },
      ],
    })).status,
    400,
  );
  assert.equal(
    (await post({
      name: "Budi",
      label: "Tebak Arti",
      score: 0,
      total: 1,
      wrong: [
        { kanji: "一", chosen: null, correct: "Satu" },
        { kanji: "二", chosen: null, correct: "Dua" },
      ],
    })).status,
    400,
  );

  console.log("ok");
}

main();
