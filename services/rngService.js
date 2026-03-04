async function rngUniqueSet(min, max, count, exclude = []) {
  const resp = await fetch("http://127.0.0.1:5000/rng/unique-set", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ min, max, count, exclude }),
  });

  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.error || "RNG service error");
  }

  return resp.json(); // { values: [...] }
}

// Used only for difficulty:
async function rngDifficultyInt(min, max) {
  const result = await rngUniqueSet(min, max, 1, []);
  return result.values[0];
}