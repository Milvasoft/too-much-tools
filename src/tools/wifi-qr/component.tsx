"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { wifiPayload, type WifiConfig, type WifiEncryption } from "./logic";

export default function WifiQrTool(_: ToolComponentProps) {
  void _;
  const [config, setConfig] = useState<WifiConfig>({
    ssid: "",
    password: "",
    encryption: "WPA",
    hidden: false,
  });
  const [qr, setQr] = useState("");

  const payload = useMemo(() => wifiPayload(config), [config]);
  const set = <K extends keyof WifiConfig>(k: K, v: WifiConfig[K]) =>
    setConfig((c) => ({ ...c, [k]: v }));

  useEffect(() => {
    let alive = true;
    if (!config.ssid.trim()) {
      setQr("");
      return;
    }
    QRCode.toDataURL(payload, { margin: 1, width: 240 })
      .then((url) => alive && setQr(url))
      .catch(() => alive && setQr(""));
    return () => {
      alive = false;
    };
  }, [payload, config.ssid]);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_auto]">
      <div className="space-y-3">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Network name (SSID)</span>
          <input
            value={config.ssid}
            onChange={(e) => set("ssid", e.target.value)}
            spellCheck={false}
            className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Password</span>
          <input
            value={config.password}
            onChange={(e) => set("password", e.target.value)}
            disabled={config.encryption === "nopass"}
            spellCheck={false}
            className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-50"
          />
        </label>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-foreground-muted">
            Encryption
            <select
              value={config.encryption}
              onChange={(e) => set("encryption", e.target.value as WifiEncryption)}
              className="h-8 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">None</option>
            </select>
          </label>
          <label className="flex items-center gap-1.5 text-sm text-foreground-muted">
            <input
              type="checkbox"
              checked={config.hidden}
              onChange={(e) => set("hidden", e.target.checked)}
            />
            Hidden network
          </label>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2">
          <span className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">
            {payload}
          </span>
          <CopyButton size="sm" variant="ghost" value={payload} />
        </div>
      </div>

      <div className="flex items-start justify-center">
        {qr ? (
          <div className="rounded-lg border border-border bg-white p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qr} alt="Wi-Fi QR code" width={220} height={220} />
          </div>
        ) : (
          <div className="flex h-56 w-56 items-center justify-center rounded-lg border border-dashed border-border text-sm text-foreground-muted">
            Enter an SSID
          </div>
        )}
      </div>
    </div>
  );
}
