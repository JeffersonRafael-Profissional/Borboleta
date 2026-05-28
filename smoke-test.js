const assert = require("node:assert/strict");

process.env.PORT = process.env.PORT || "4174";

const baseUrl = `http://127.0.0.1:${process.env.PORT}`;

async function waitForServer() {
  const started = Date.now();

  while (Date.now() - started < 5000) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
  }

  throw new Error("Server did not start in time.");
}

async function read(path) {
  const response = await fetch(`${baseUrl}${path}`);
  assert.equal(response.status, 200, `${path} should return HTTP 200`);
  return response.text();
}

async function run() {
  const server = require("./dev-server");

  try {
    await waitForServer();

    const [html, js, css] = await Promise.all([
      read("/"),
      read("/app.js"),
      read("/styles.css")
    ]);

    assert.match(html, /id="app"/, "HTML should expose the app mount point");
    assert.match(html, /app\.js/, "HTML should load the JavaScript monolith");
    assert.match(html, /styles\.css/, "HTML should load the stylesheet");
    assert.match(js, /function render\(\)/, "app.js should centralize rendering");
    assert.match(js, /addEventListener/, "app.js should bind interactions");
    assert.match(js, /showToast/, "app.js should include contact/favorite feedback");
    assert.match(css, /\.photo-large/, "CSS should style the main gallery");
    assert.match(css, /\.bottom-nav/, "CSS should style mobile navigation");
    assert.match(css, /@media \(min-width: 760px\)/, "CSS should include desktop layout");

    console.log("Smoke tests passed.");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
