"use client";

import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { BiConverter } from "@/components/tool/BiConverter";
import { tomlToYaml, yamlToToml } from "./logic";

const EXAMPLE = `title: Too Much Tools
owner:
  name: Ada
  roles:
    - admin
    - user
server:
  host: localhost
  ports:
    - 80
    - 443
  enabled: true
`;

export default function YamlTomlTool({ initialInput }: ToolComponentProps) {
  return (
    <BiConverter
      definition={getDefinition("yaml-toml")!}
      leftLabel="YAML"
      rightLabel="TOML"
      leftLanguage="yaml"
      forward={yamlToToml}
      backward={tomlToYaml}
      example={EXAMPLE}
      initialInput={initialInput}
    />
  );
}
