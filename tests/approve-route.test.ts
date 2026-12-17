// The approval endpoint, called the way the page calls it.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

import { POST } from "../src/app/api/cohorts/approve/route";
import { getAudit, getScan, resetState } from "../src/lib/store";

beforeEach(() => resetState());

const post = (body: string) =>
  POST(new Request("http://localhost/api/cohorts/approve", { method: "POST", body, headers: { "content-type": "application/json" } }) as never);

test("a request body that is not JSON is a 400 that says so", async () => {
  const res = await post("cohortId=COH-01");
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /must be JSON/);
});

test("an approver that is not text is refused, not turned into a name", async () => {
  const target = getScan().cohorts.find((c) => !c.requiresEscalation)!;
  for (const approver of [{ name: "x" }, ["Dana"], 42, true]) {
    const res = await post(JSON.stringify({ cohortId: target.id, approver }));
    assert.equal(res.status, 400, JSON.stringify(approver));
    assert.match((await res.json()).error, /approver must be a name/);
  }
  assert.equal(getScan().cohorts.find((c) => c.id === target.id)!.status, "pending");
  assert.equal(getAudit().length, 1);
});
