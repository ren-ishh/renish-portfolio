import assert from "node:assert/strict";
import test from "node:test";
import { getGitHubProjects } from "../src/lib/github.ts";

const repo = {
  owner: { login: "ren-ishh" },
  name: "fresh-project",
  language: "Go",
  description: "New app",
  homepage: "https://example.com/",
};

test("publishes new projects in push order and skips unrelated repositories", async (t) => {
  const request = t.mock.method(globalThis, "fetch", async () =>
    Response.json([
      repo,
      { ...repo, name: "ren-ishh" },
      { ...repo, name: "renish-portfolio" },
      { ...repo, name: "fork", fork: true },
      { ...repo, name: "old", archived: true },
      { ...repo, name: "secret", private: true },
      { ...repo, name: "other", owner: { login: "other" } },
      { ...repo, name: "quickrent", homepage: "javascript:alert(1)" },
    ]),
  );
  const { synced, projects } = await getGitHubProjects();
  const [url, options] = request.mock.calls[0].arguments;
  assert.equal(new URL(url).pathname, "/users/ren-ishh/repos");
  assert.equal(new URL(url).searchParams.get("sort"), "pushed");
  assert.equal(options.next.revalidate, 3600);
  assert.equal(synced, true);
  assert.deepEqual(
    projects.map((item) => item.title),
    ["Fresh Project", "QuickRent"],
  );
  assert.equal(projects[0].live, repo.homepage);
  assert.deepEqual(projects[0].tech, ["Go"]);
  assert.equal(projects[1].live, null);
});

test("keeps loading until a partial page", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) => {
    const page = new URL(url).searchParams.get("page");
    assert.ok(page === "1" || page === "2");
    return Response.json(
      page === "1" ? Array.from({ length: 100 }, (_, i) => ({ ...repo, name: "sample-" + i })) : [repo],
    );
  });
  const { projects } = await getGitHubProjects();
  assert.equal(projects.length, 101);
  assert.equal(projects.at(-1).slug, repo.name);
});

test("distinguishes an empty profile from a GitHub outage", async (t) => {
  const request = t.mock.method(globalThis, "fetch", async () => Response.json([]));
  assert.deepEqual(await getGitHubProjects(), { projects: [], synced: true });
  request.mock.mockImplementation(async () => new Response(null, { status: 503 }));
  t.mock.method(console, "warn", () => {});
  const fallback = await getGitHubProjects();
  assert.equal(fallback.synced, false);
  assert.equal(fallback.projects[0].title, "TerraVise");
});

test("pins TerraVise and retains GitHub push order for the other cards", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json([repo, { ...repo, name: "quickrent" }, { ...repo, name: "TerraVise" }]),
  );
  const { projects } = await getGitHubProjects();
  assert.deepEqual(
    projects.map(({ title }) => title),
    ["TerraVise", "Fresh Project", "QuickRent"],
  );
});
