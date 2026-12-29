"use client";

import { useState } from "react";
import Link from "next/link";
import type { CartModelRecord } from "@/types/part";
import { getCompatibleParts } from "@/lib/catalog";

export default function SeasonalServiceKit({
  cart,
}: {
  cart: CartModelRecord;
}) {
  const [copied, setCopied] = useState(false);
  const [selectedMode, setSelectedMode] = useState("");
  const hasGas = cart.powertrain.some((item) => item.includes("Gas"));
  const mixed =
    hasGas &&
    cart.powertrain.some(
      (item) => item.includes("Electric") || item === "AC Drive"
    );

  if (mixed && !selectedMode) {
    return (
      <section className="panel">
        <p className="eyebrow">POWERTRAIN-SPECIFIC PARTS</p>
        <h2>Choose the cart you have</h2>
        <p>
          This model page includes gas and electric variants. Select the
          installed system before viewing the service list.
        </p>
        <div className="mode-buttons">
          <button className="btn" onClick={() => setSelectedMode("Gas")}>
            Gas
          </button>
          <button className="btn" onClick={() => setSelectedMode("Electric")}>
            Electric
          </button>
        </div>
        <p className="small muted">
          This selection is temporary and does not change the saved cart record.
        </p>
      </section>
    );
  }

  const gas = mixed ? selectedMode === "Gas" : hasGas;
  const electric = !gas;
  const matched = getCompatibleParts(cart).filter((part) => {
    const gasOnly = [
      "drive-belt",
      "starter-generator-belt",
      "voltage-regulator",
      "oil-filter",
      "air-filter",
    ].includes(part.category);
    const electricOnly =
      part.category === "solenoid" || part.category === "battery-cable";
    return gasOnly ? gas : electricOnly ? electric : true;
  });

  const checklist = [
    ...(gas
      ? [
          {
            name: "Drive belt",
            part: matched.find((item) => item.category === "drive-belt"),
          },
          {
            name: "Starter / generator belt",
            part: matched.find(
              (item) => item.category === "starter-generator-belt"
            ),
          },
        ]
      : [
          {
            name: "Solenoid",
            part: matched.find((item) => item.category === "solenoid"),
          },
        ]),
    {
      name: "Brake shoes",
      part: matched.find((item) => item.category === "brake-shoes"),
    },
    ...(gas
      ? [
          {
            name: "Voltage regulator",
            part: matched.find(
              (item) => item.category === "voltage-regulator"
            ),
          },
          {
            name: "Oil filter",
            part: matched.find((item) => item.category === "oil-filter"),
          },
          {
            name: "Air filter",
            part: matched.find((item) => item.category === "air-filter"),
          },
        ]
      : [
          {
            name: "Battery cables / receptacle",
            part: matched.find((item) => item.category === "battery-cable"),
          },
        ]),
  ];

  const content = checklist
    .map(
      (item) =>
        `${item.name}: ${
          item.part
            ? `OEM ${item.part.oemPartNumber}`
            : "Verify by engine / serial on cart"
        }`
    )
    .join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        `${cart.brand} ${cart.model} · ${cart.years}\n${content}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel-title-row">
        <div>
          <p className="eyebrow">PRE-SEASON / SHOP COUNTER</p>
          <h2>Service check list</h2>
        </div>
        <span className="badge">{gas ? "GAS" : "ELECTRIC"}</span>
      </div>

      {mixed && (
        <p className="selected-mode-note">
          Selected: {selectedMode}{" "}
          · <button onClick={() => setSelectedMode("")}>change</button>
        </p>
      )}

      <ul className="checklist">
        {checklist.map((item) => {
          const amazonHref = item.part?.amazonDirectUrl
            ? item.part.amazonDirectUrl
            : item.part
            ? `/out?merchant=amazon&q=${encodeURIComponent(
                item.part.affiliateQuery ??
                  `${item.part.brand} ${item.part.oemPartNumber}`
              )}`
            : "";

          return (
            <li key={item.name}>
              <input
                className="checkmark"
                type="checkbox"
                aria-label={`Mark ${item.name} checked`}
              />
              <span>
                {item.part ? (
                  <Link href={`/parts/${item.part.slug}`}>
                    <strong>{item.name}</strong>
                    <small>
                      {item.part.oemPartNumber} · verify exact fitment
                    </small>
                  </Link>
                ) : (
                  <>
                    <strong>{item.name}</strong>
                    <small>Verify on cart · no universal cross listed</small>
                  </>
                )}
              </span>
              {item.part &&
                (item.part.amazonDirectUrl ? (
                  <a
                    className="mono-chip"
                    href={amazonHref}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                  >
                    Amazon ↗
                  </a>
                ) : (
                  <Link
                    className="mono-chip"
                    href={amazonHref}
                    rel="nofollow sponsored"
                  >
                    Find ↗
                  </Link>
                ))}
            </li>
          );
        })}
      </ul>

      <div className="kit-actions">
        <button className="btn btn-primary" onClick={copy}>
          Copy counter list
        </button>
        {copied && (
          <span className="copy-state" role="status">
            Copied
          </span>
        )}
      </div>
    </section>
  );
}
