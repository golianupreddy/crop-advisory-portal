export function advisoryToText(entry, t) {
  const a = entry.advisory;
  const i = entry.input;
  const lines = [];
  lines.push(`${t.title}`);
  lines.push(`${t.forCrop}: ${i.crop} | ${t.forLocation}: ${i.location}`);
  lines.push("");
  lines.push(`${t.summary}:`);
  lines.push(a.summary);
  lines.push("");
  lines.push(`${t.causes}:`);
  a.likely_causes.forEach((c, n) => {
    const cat = t.category[c.category] || c.category;
    const lik = t.likelihood[c.likelihood] || c.likelihood;
    lines.push(`${n + 1}. ${c.title} [${cat}, ${lik}] - ${c.explanation}`);
  });
  lines.push("");
  lines.push(`${t.checklist}:`);
  a.inspection_checklist.forEach((x) => lines.push(`- ${x}`));
  lines.push("");
  lines.push(`${t.actions}:`);
  a.recommendations.forEach((r, n) => lines.push(`${n + 1}. ${r.title}: ${r.details}`));
  lines.push("");
  lines.push(`${t.safety}:`);
  lines.push(a.safety_note);
  lines.push("");
  lines.push(`${t.plan}:`);
  a.seven_day_plan.forEach((d) =>
    lines.push(`${d.day} - ${t.irrigation}: ${d.irrigation} | ${t.monitoring}: ${d.monitoring}`)
  );
  lines.push("");
  lines.push(`${t.expert}:`);
  lines.push(a.when_to_call_expert);
  lines.push("");
  lines.push(t.footer);
  return lines.join("\n");
}
