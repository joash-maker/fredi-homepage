// The Fredi product demo does not dispatch tradespeople or book callbacks.
export const URGENT_REPLY = "I can’t arrange an urgent visit through this demo. If you need help now, call the business on its published number rather than waiting for a callback. No visit or callback has been requested.";
export const CALLBACK_REPLY = "Fredi can note when you’d prefer a call, and the team can confirm what’s possible. This is a demo, so no real callback has been requested.";

export function urgentDemoReply(messages) {
  const recent = messages.filter(m => m?.role === "user" && typeof m.content === "string").slice(-2);
  const latest = recent.at(-1)?.content.slice(0, 2000) ?? "";
  const context = recent.map(m => m.content.slice(0, 2000)).join(" ");
  if (/\b(?:smell(?:s|ing)? (?:of )?gas|gas leak|carbon monoxide|immediate danger)\b/i.test(latest)) {
    return "This demo can’t arrange emergency help. If there’s an immediate danger, contact the appropriate emergency service directly. Don’t wait for a callback.";
  }
  const asksForHelpNow = /\b(?:urgent|emergency)\b|\b(?:come|attend|visit|send|someone|engineer|plumber|call)\b[^.!?\n]{0,60}\b(?:now|asap|right away|today|tonight|immediately|\d{1,2}(?::\d{2})?\s*(?:am|pm))\b/i.test(latest);
  const incident = /\b(?:leak(?:ing)?|flood(?:ing)?|burst pipe|boiler(?:['’]s)? (?:broken|failed|packed in)|emergency)\b/i.test(context);
  return asksForHelpNow && incident ? URGENT_REPLY : null;
}

export function avoidCallbackPromises(reply) {
  const timing = /\b(?:call(?:s|ed|ing)? (?:you )?back|ring(?:s|ing)? (?:you )?back|return(?:s|ing)? your call|get back to you|callback|reach a real person)\b[^.!?\n]{0,32}\b(?:straight away|right away|immediately|fast|shortly|within (?:the next )?\d+|in \d+ (?:minutes?|hours?)|today|tonight|same day|next working day)\b/i;
  const reverse = /\b(?:immediate|guaranteed|same[- ]day|next[- ]day)\s+(?:callback|call back|response|visit)\b/i;
  const visit = /\b(?:engineer|plumber|team|someone)\b[^.!?\n]{0,25}\b(?:will|can|would|has been)\b[^.!?\n]{0,18}\b(?:arrive|come out|be there|be dispatched)\b[^.!?\n]{0,35}\b(?:today|tonight|asap|right away|within \d+|at \d{1,2}(?::\d{2})?\s*(?:am|pm))\b/i;
  return timing.test(reply) || reverse.test(reply) || visit.test(reply) ? CALLBACK_REPLY : reply;
}
