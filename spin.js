// Paste your Cloudflare Worker URL here (no trailing slash). See worker/SETUP.md
const API = "https://lovers-spin.loversarena.workers.dev";

(async () => {
  const $ = id => document.getElementById(id);
  const wheel = $("wheel"), status = $("status"), spin = $("spin"), login = $("login");
  const say = t => status.textContent = t;
  let prizes = ["100k OwO", "Better luck", "200k OwO", "₹10", "300k OwO", "1M OwO", "Netflix login"];
  let turn = 0, voteAgain = 0;
  const draw = () => {
    const step = 360 / prizes.length, colors = ["#5b46e5","#2b2756","#b81f91","#0b7f89","#c2410c","#7c2bbf","#b4132f"];
    wheel.style.background = `conic-gradient(${prizes.map((_, i) => `${colors[i % colors.length]} ${i * step}deg ${(i + 1) * step}deg`)})`;
    wheel.replaceChildren(...prizes.map((p, i) => {
      const s = document.createElement("span");
      s.textContent = p;
      s.style.transform = `rotate(${(i + .5) * step}deg)`;
      return s;
    }));
  };
  draw();
  const angleFor = d => {
  let i = prizes.indexOf(d.prize);
  if (i < 0) i = d.index;
  return 360 - (i + .5) * (360 / prizes.length);
};
  if (!API) { login.disabled = true; return say("The wheel is opening soon."); }

  const hash = new URLSearchParams(location.hash.slice(1));
  if (hash.get("token")) {
    sessionStorage.setItem("spinToken", hash.get("token"));
    history.replaceState(null, "", location.pathname);
  }
  login.onclick = () => location.href = API + "/login";
  const call = async (path, method = "GET") => {
    const r = await fetch(API + path, { method, headers: { Authorization: "Bearer " + (sessionStorage.getItem("spinToken") || "") } });
    if (r.status === 401) throw new Error("Log in with Discord to start.");
    if (!r.ok) throw new Error("Could not check right now. Try again in a minute.");
    return r.json();
  };
  const won = d => `You won ${d.prize}. Claim code: ${d.code}. Open a ticket on Discord to claim it.`;
  const refresh = async () => {
    const d = await call("/me");
    spin.disabled = !(d.voted && !d.result);
   if (d.result) {
  turn = angleFor(d.result);
  wheel.style.transition = "none";
  wheel.style.transform = `rotate(${turn}deg)`;
  wheel.offsetHeight;
  wheel.style.transition = "";
  say(won(d.result));
}
  };
  spin.onclick = async () => {
    spin.disabled = true;
    try {
      const d = await call("/spin", "POST");
      if (d.index < 0) return say("No active vote found. Vote on Top.gg first.");
  turn = Math.ceil(turn / 360) * 360 + 1800 + angleFor(d);
      wheel.style.transform = `rotate(${turn}deg)`;
      say("Spinning…");
      setTimeout(() => say(won(d)), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 5100);
    } catch (e) { say(e.message); spin.disabled = false; }
  };
  try {
    prizes = await (await fetch(API + "/prizes")).json();
    draw();
    await refresh();
  } catch (e) { say(e.message); }
  addEventListener("focus", () => { if (!voteAgain) refresh().catch(e => say(e.message)); });
})();
