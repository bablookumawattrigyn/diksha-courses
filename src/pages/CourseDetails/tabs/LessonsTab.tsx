import React, { useState } from 'react';

const LessonsTab: React.FC = () => {
  const modules = [
    {
      id: 'm1',
      title: 'Module 1 : Micro-Organism friend and FOE',
      progress: '0%',
      items: [
        { title: 'Micro-Organisms', action: 'View', done: true },
        { title: 'Video', action: 'view', done: true },
        { title: 'Exercise 1.1', action: 'View', done: true },
        { title: 'Feedback', action: 'Give Feedback', done: true },
      ],
    },
    { id: 'm2', title: 'Module 2 : Crop production and management', progress: '0%', items: [] as any[] },
    { id: 'm3', title: 'Module 3 : Photosynthesis', progress: '0%', items: [{ title: 'Organisms', action: 'View', done: false, note: 'Not available unless the above activity (activity name) is completed' }] },
    { id: 'm4', title: 'Module 4 : Useful Microorganisms', progress: '0%', items: [] as any[] },
    { id: 'm5', title: 'Module 5 : Microorganisms', progress: '0%', items: [] as any[] },
  ];

  const [openId, setOpenId] = useState<string | null>('m1');
  const toggle = (id: string) => setOpenId(prev => (prev === id ? null : id));

  const Pills = () => (
    <div className="course-details__pills">
      <button type="button" className="course-details__pill">
        <span className="material-symbols-outlined">description</span> Summary
      </button>
      <button type="button" className="course-details__pill">
        <span className="material-symbols-outlined">podcasts</span> Podcast
      </button>
      <button type="button" className="course-details__pill">
        <span className="material-symbols-outlined">forum</span> Join the Conversation
      </button>
      <button type="button" className="course-details__pill">
        <span className="material-symbols-outlined">fact_check</span> Check your knowledge
      </button>
    </div>
  );

  return (
    <div className="course-details__panel">
      <div className="d-flex justify-content-end mb-2">
        <button className="btn btn-link course-details__rate-review px-0">
          <span className="material-symbols-outlined align-middle me-1">star</span>
          Rate &amp; Review Course
        </button>
      </div>

      <div className="course-details__accordion">
        {modules.map(mod => {
          const isOpen = openId === mod.id;
          return (
            <div key={mod.id} className={`course-details__module card ${isOpen ? 'course-details__module--open' : ''}`}>
              <button
                type="button"
                className="course-details__module-head d-flex justify-content-between align-items-center"
                onClick={() => toggle(mod.id)}
                aria-expanded={isOpen}
              >
                <div className="d-flex align-items-center gap-2">
                  <span className="material-symbols-outlined course-details__chev">{isOpen ? 'expand_less' : 'expand_more'}</span>
                  <div className="fw-semibold">{mod.title}</div>
                </div>
                <div className="course-details__module-status">
                  <span className="course-details__status-pill">{mod.progress}</span>
                </div>
              </button>

              {!isOpen && (
                <div className="course-details__module-collapsed">
                  <Pills />
                </div>
              )}

              {isOpen && (
                <div className="course-details__module-body">
                  <div className="course-details__module-actions">
                    <Pills />
                  </div>

                  {mod.items.map((it, idx) => (
                    <div key={`${mod.id}-${idx}`} className="course-details__lesson-row d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-start gap-2">
                        <span className="material-symbols-outlined course-details__doc">description</span>
                        <div>
                          <div className="course-details__lesson-title">{it.title}</div>
                          {'note' in it && it.note ? <div className="course-details__lesson-note">{it.note}</div> : null}
                        </div>
                      </div>

                      <div className="d-flex align-items-center gap-2">
                        <span className={`course-details__check ${it.done ? 'course-details__check--done' : ''}`}>
                          <span className="material-symbols-outlined">{it.done ? 'check_circle' : 'radio_button_unchecked'}</span>
                        </span>
                        <button className={`btn btn-sm ${it.done ? 'btn-primary' : 'btn-secondary'} course-details__lesson-btn`}>
                          {it.action}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LessonsTab;

