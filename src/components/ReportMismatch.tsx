"use client";

import { useState } from "react";

export default function ReportMismatch({ cartLabel }: { cartLabel?: string }) {
  const [part, setPart] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");
  async function copyReport() {
    const text = `ExactCartPart fitment report\nCart: ${cartLabel || "Not specified"}\nPart/OEM: ${part || "Not specified"}\nMismatch note: ${note || "Not specified"}\nPlease omit personal information.`;
    try { await navigator.clipboard.writeText(text); setStatus("Report copied. Send it through the support channel you choose."); }
    catch { setStatus(text); }
  }
  return <div className="panel report-box"><p className="eyebrow">FITMENT MISMATCH</p><h2>Help flag a wrong cross-reference</h2><p>This static preview does not send reports. Copy the details and send them through your preferred contact channel; leave personal information out.</p><div className="field"><label htmlFor="report-cart">Cart</label><input id="report-cart" value={cartLabel ?? ""} readOnly /></div><div className="field"><label htmlFor="report-part">OEM / part number</label><input id="report-part" value={part} onChange={(event) => setPart(event.target.value)} placeholder="Number on the old part or package" /></div><div className="field"><label htmlFor="report-note">What did not match?</label><textarea id="report-note" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Year / configuration mismatch, short explanation" /></div><button className="btn btn-primary" onClick={copyReport}>Copy report text</button>{status && <p className="copy-state" role="status">{status}</p>}</div>;
}
