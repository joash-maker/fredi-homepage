import test from "node:test";
import assert from "node:assert/strict";
import { urgentDemoReply, avoidCallbackPromises, URGENT_REPLY, CALLBACK_REPLY } from "../api/_callback.js";
const user = content => ({role:"user",content});

test("boiler regression: no visit or immediate callback", () => {
  assert.equal(urgentDemoReply([user("This is a fictional scenario for testing only. A customer has a leaking boiler and asks if anyone can come at 8pm. How would you respond?")]), URGENT_REPLY);
});
test("a same-day follow-up uses the previous problem", () => {
  assert.equal(urgentDemoReply([user("My combi is leaking."),user("Can anyone come today?")]), URGENT_REPLY);
});
test("immediate danger does not wait for a callback", () => {
  assert.match(urgentDemoReply([user("I smell gas in the kitchen.")]), /Don’t wait for a callback/);
});
test("pricing and non-urgent questions keep the normal route", () => {
  for (const s of ["How much is Capture+ and is setup guaranteed within 72 hours?", "I have a small leak. Can I get a quote next week?"]) assert.equal(urgentDemoReply([user(s)]), null);
});
test("the model’s observed callback claims are not shown", () => {
  for (const s of ["Your team rings back immediately.", "Customers reach a real person fast.", "We can offer an immediate callback.", "An engineer will come out tonight."]) assert.equal(avoidCallbackPromises(s), CALLBACK_REPLY, s);
});
test("callback preferences and booking links are not blocked", () => {
  const s = "Is there a good time for the team to call you back? They’ll confirm what’s possible. https://www.mediahubink.com/book";
  assert.equal(avoidCallbackPromises(s), s);
});
