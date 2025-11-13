"use client";
import { useState } from 'react';

export default function HomePage() {
  const [brand, setBrand] = useState(`{\n  "name": "GrowthGita",
  "voice": {"tone": "helpful authority", "style": "concise, modern Indian marketer"},
  "colors": ["#0F172A", "#F8FAFC", "#22C55E", "#EAB308"],
  "website": "https://growthgita.example",
  "keywords": ["AI tools", "marketing automation", "ROI", "content ops"]
}`);
  const [request, setRequest] = useState(`{\n  "campaign_goal": "Educate on AI tool stack for SMB marketers",
  "target_platforms": ["x", "instagram", "linkedin", "facebook", "pinterest"],
  "topic": "5 AI tools to automate social content",
  "cta": "Download the free stack guide",
  "link": "https://growthgita.example/ai-stack",
  "desired_date": "2025-11-20"
}`);
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string>('');

  async function onGenerate() {
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brand: JSON.parse(brand),
          request: JSON.parse(request)
        })
      });
      const text = await res.text();
      if (!res.ok) throw new Error(text || 'Request failed');
      // Ensure only the JSON object is shown
      setOutput(text.trim());
    } catch (e: any) {
      setError(e?.message ?? 'Failed to generate');
    } finally {
      setLoading(false);
    }
  }

  function copy() {
    navigator.clipboard.writeText(output);
  }

  return (
    <main className="main">
      <section className="grid">
        <div>
          <h2>Brand Profile JSON</h2>
          <textarea value={brand} onChange={(e) => setBrand(e.target.value)} spellCheck={false} />
        </div>
        <div>
          <h2>Publishing Request JSON</h2>
          <textarea value={request} onChange={(e) => setRequest(e.target.value)} spellCheck={false} />
        </div>
      </section>
      <div className="actions">
        <button onClick={onGenerate} disabled={loading}>
          {loading ? 'Generating?' : 'Generate Content Package'}
        </button>
        {output && (
          <button className="secondary" onClick={copy}>Copy JSON</button>
        )}
      </div>
      {error && <pre className="error">{error}</pre>}
      {output && (
        <section>
          <h2>Output (exact JSON)</h2>
          <pre className="code">{output}</pre>
        </section>
      )}
    </main>
  );
}
