import test from "node:test";
import assert from "node:assert/strict";
import { parseModelId } from "../src/parse-model-id.js";

test("splits provider and model", () => {
  assert.deepEqual(parseModelId("acme/chat-1"), { provider: "acme", model: "chat-1" });
});

test("keeps later slashes in the model name", () => {
  assert.deepEqual(parseModelId("hub/org/chat-1"), { provider: "hub", model: "org/chat-1" });
});

test("trims whitespace and lowercases only the provider", () => {
  assert.deepEqual(parseModelId(" Acme/Chat-1 "), { provider: "acme", model: "Chat-1" });
});

test("rejects malformed ids", () => {
  for (const id of ["", "chat-1", "/chat-1", "acme/", " / ", undefined, 42]) {
    assert.throws(() => parseModelId(id), TypeError);
  }
});
