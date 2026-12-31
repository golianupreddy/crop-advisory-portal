const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);

function itemText(x, t) {
  if (typeof x === "string") return x;
  if (!x || typeof x !== "object") return "";
  if (x.day != null) {
    const parts = [
      x.irrigation && `${t?.irrigation || "Irrigation"}: ${x.irrigation}`,
      x.monitoring && `${t?.monitoring || "Monitoring"}: ${x.monitoring}`,
    ].filter(Boolean);
    return `${x.day} - ${parts.join(" | ")}`;
  }
  const tags = [
    t?.category?.[x.category] || x.category,
    t?.likelihood?.[x.likelihood] || x.likelihood,
  ].filter(Boolean).join(", ");
  const head = [x.title, tags && `[${tags}]`].filter(Boolean).join(" ");
  return [head, x.details || x.explanation].filter(Boolean).join(": ");
}

// Accepts old (object or string arrays) and new advisory shapes.
export function normalizeAdvisory(a = {}, t) {
  const lines = (v) => list(v).map((x) => itemText(x, t)).filter(Boolean);
  const chem = a.chemical_control || {};
  return {
    ...a,
    likely_causes: lines(a.likely_causes),
    inspection_checklist: lines(a.inspection_checklist),
    recommended_steps: lines(a.recommended_steps || a.recommendations),
    seven_day_plan: lines(a.seven_day_plan),
    visual_observations: lines(a.visual_observations),
    symptoms: lines(a.symptoms),
    organic_control: lines(a.organic_control),
    prevention: lines(a.prevention),
    expert_contact: a.expert_contact || a.when_to_call_expert || "",
    chemical_control: {
      active_ingredient: a.confidence_level === "low" ? "" : chem.active_ingredient || "",
      dosage_per_acre: a.confidence_level === "low" ? "" : chem.dosage_per_acre || "",
      safety_notes: chem.safety_notes || "",
    },
    escalate: a.escalation_required === true || a.confidence_level === "low",
  };
}

export function advisoryToText(entry, t) {
  const a = normalizeAdvisory(entry.advisory || entry.result || entry, t);
  const i = entry.input || {};
  const block = (title, value) => {
    const items = list(value);
    return items.length ? `${title}:\n${items.map((x) => `- ${x}`).join("\n")}` : "";
  };
  return [
    t.title,
    `${t.forCrop}: ${i.crop || "-"} | ${t.forLocation}: ${i.location || "-"}`,
    block(t.summary, a.summary),
    block(t.causes, a.likely_causes),
    block(t.checklist, a.inspection_checklist),
    block(t.actions, a.recommended_steps),
    block(t.safety, a.safety_note),
    block(t.plan, a.seven_day_plan),
    block(t.expert, a.expert_contact),
    t.footer,
  ].filter(Boolean).join("\n\n");
}