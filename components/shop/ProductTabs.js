'use client';

import { useState } from 'react';

export default function ProductTabs({ description, features, details }) {
  const [tab, setTab] = useState('deskripsi');
  const tabs = [
    { id: 'deskripsi', label: 'Deskripsi' },
    { id: 'detail', label: 'Detail produk' },
  ];

  return (
    <div className="mt-14">
      <div role="tablist" aria-label="Informasi produk" className="flex gap-1 border-b border-gray-200">
        {tabs.map((t) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={`-mb-px border-b-2 px-5 py-3 text-sm font-semibold ${tab === t.id ? 'border-primary text-primary' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id="panel-deskripsi" role="tabpanel" aria-labelledby="tab-deskripsi" hidden={tab !== 'deskripsi'} className="py-6">
        <p className="max-w-3xl leading-relaxed text-gray-700">{description}</p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-gray-700">
          {features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>

      <div id="panel-detail" role="tabpanel" aria-labelledby="tab-detail" hidden={tab !== 'detail'} className="py-6">
        <dl className="grid max-w-xl grid-cols-[160px_1fr] gap-y-3 text-sm">
          {details.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-semibold text-gray-900">{k}</dt>
              <dd className="text-gray-700">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
