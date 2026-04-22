/**
 * Basic API smoke tests — run with: node tests/api.test.js
 * Requires the server to be running on localhost:5000
 */

const BASE = "http://localhost:5000/api";
let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    console.log(`  ✅ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ ${name}: ${err.message}`);
    failed++;
  }
}

function assert(condition, msg) {
  if (!condition) throw new Error(msg || "Assertion failed");
}

(async () => {
  console.log("\n🧪 YojanaBot API Tests\n");

  // Health check
  await test("GET /api/health returns 200", async () => {
    const res = await fetch(`${BASE}/health`);
    assert(res.ok, `Status: ${res.status}`);
    const json = await res.json();
    assert(json.success === true);
  });

  // Get all schemes
  await test("GET /api/schemes returns schemes array", async () => {
    const res = await fetch(`${BASE}/schemes`);
    const json = await res.json();
    assert(json.success === true);
    assert(Array.isArray(json.data));
    assert(json.data.length > 0);
  });

  // Filter by category
  await test("GET /api/schemes?category=agri filters correctly", async () => {
    const res = await fetch(`${BASE}/schemes?category=agri`);
    const json = await res.json();
    assert(json.data.every((s) => s.tag === "agri"), "Non-agri scheme returned");
  });

  // Filter by income
  await test("GET /api/schemes?income=low filters correctly", async () => {
    const res = await fetch(`${BASE}/schemes?income=low`);
    const json = await res.json();
    assert(json.data.every((s) => s.eligibility.income.includes("low")));
  });

  // Get single scheme
  await test("GET /api/schemes/1 returns a scheme", async () => {
    const res = await fetch(`${BASE}/schemes/1`);
    const json = await res.json();
    assert(json.success === true);
    assert(json.data.id === 1);
  });

  // 404 scheme
  await test("GET /api/schemes/9999 returns 404", async () => {
    const res = await fetch(`${BASE}/schemes/9999`);
    assert(res.status === 404);
  });

  // Chat endpoint
  await test("POST /api/chat returns bot response", async () => {
    const res = await fetch(`${BASE}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Tell me about PM Kisan" }),
    });
    const json = await res.json();
    assert(json.success === true);
    assert(typeof json.data.text === "string");
    assert(Array.isArray(json.data.quick));
  });

  // Chat default response
  await test("POST /api/chat returns default for unknown query", async () => {
    const res = await fetch(`${BASE}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "what is the meaning of life" }),
    });
    const json = await res.json();
    assert(json.success === true);
    assert(json.data.text.includes("I can help"));
  });

  // Chat welcome
  await test("GET /api/chat/welcome returns welcome message", async () => {
    const res = await fetch(`${BASE}/chat/welcome`);
    const json = await res.json();
    assert(json.success === true);
    assert(json.data.text.includes("Namaste"));
  });

  console.log(`\n📊 Results: ${passed} passed, ${failed} failed\n`);
  process.exit(failed > 0 ? 1 : 0);
})();
