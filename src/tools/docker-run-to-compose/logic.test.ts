import { describe, expect, it } from "vitest";
import { load } from "js-yaml";
import { dockerRunToCompose, tokenize } from "./logic";

describe("docker-run-to-compose", () => {
  it("tokenizes quotes and line continuations", () => {
    expect(tokenize('a "b c" \\\n d')).toEqual(["a", "b c", "d"]);
  });

  it("converts a typical run command", () => {
    const yaml = dockerRunToCompose(
      "docker run -d --name web -p 8080:80 -e ENV=prod -v ./data:/data --restart always nginx:alpine",
    );
    const parsed = load(yaml) as { services: Record<string, Record<string, unknown>> };
    const web = parsed.services.web;
    expect(web.image).toBe("nginx:alpine");
    expect(web.container_name).toBe("web");
    expect(web.ports).toEqual(["8080:80"]);
    expect(web.environment).toEqual(["ENV=prod"]);
    expect(web.volumes).toEqual(["./data:/data"]);
    expect(web.restart).toBe("always");
  });

  it("supports --flag=value and derives the service name from the image", () => {
    const yaml = dockerRunToCompose("docker run --restart=on-failure redis:7");
    const parsed = load(yaml) as { services: Record<string, unknown> };
    expect(Object.keys(parsed.services)).toEqual(["redis"]);
  });

  it("captures the trailing command", () => {
    const yaml = dockerRunToCompose("docker run alpine echo hello world");
    const parsed = load(yaml) as { services: Record<string, Record<string, unknown>> };
    expect(parsed.services.alpine.command).toEqual(["echo", "hello", "world"]);
  });

  it("throws when no image is present", () => {
    expect(() => dockerRunToCompose("docker run -d")).toThrow();
  });
});
