'use client';

import { useState } from 'react';

const CAPS = [
  {
    id: 'tech',
    label: 'Technology',
    tag: '01 / TECHNOLOGY',
    title: 'Tools that respect intelligence.',
    copy: 'Software and internal systems built for the people who use them daily, not for the demo. Fewer, sharper tools over sprawling suites.',
    steps: ['Map the workflow as it actually happens', 'Build the smallest tool that removes the friction', 'Hand it off with nothing left to configure']
  },
  {
    id: 'hosp',
    label: 'Hospitality',
    tag: '02 / HOSPITALITY',
    title: 'Experiences built around attention.',
    copy: 'Spaces and services designed to make people feel considered, where the operational backbone is invisible and the welcome isn\u2019t.',
    steps: ['Study the guest journey end to end', 'Design the system behind the moment', 'Keep the seams out of view']
  },
  {
    id: 'uncharted',
    label: 'Uncharted',
    tag: '03 / UNCHARTED',
    title: 'The next problem is already out there.',
    copy: 'A standing practice of finding the overlooked corners, the friction nobody has built for yet, and moving on it early.',
    steps: ['Go looking before anyone asks us to', 'Prototype quietly, in the real environment', 'Decide, slowly, whether it deserves to exist']
  }
];

export function CapabilitySelector() {
  const [active, setActive] = useState(CAPS[0].id);

  return (
    <>
      <div className="cap-tabs">
        {CAPS.map((c) => (
          <button key={c.id} className="cap-tab" data-active={active === c.id} onClick={() => setActive(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="cap-stage">
        {CAPS.map((c) => (
          <div key={c.id} className="cap-panel" data-active={active === c.id}>
            <div>
              <span>{c.tag}</span>
              <h3>{c.title}</h3>
              <p>{c.copy}</p>
              <ol>
                {c.steps.map((s, i) => (
                  <li key={s}>
                    <b>{String(i + 1).padStart(2, '0')}</b> {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="cap-diagram">
              <i />
              <i />
              <i />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
