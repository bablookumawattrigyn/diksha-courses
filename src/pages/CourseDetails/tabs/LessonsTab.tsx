import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PodcastFeature, { type IngestPayload } from '../../../components/PodcastFeature';

const LessonsTab: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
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

  // Static payload for now (later: build from API file URLs)
  const ingestPayload: IngestPayload = {
    module_id: 'audio-section-2245',
    files: [
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/migrated_lms/680600b3a1d5d_1745223859_43_Matter.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/migrated_lms/680601aa0ded2_1745224106_43_Explain the composition of matter and their properties .mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/migrated_lms/68062c03cf39d_1745234947_43_Illustrate%20the%20concept%20of%20diffusion.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/migrated_lms/67e7ccae36204_1743244462_43_T8_Transformation between different states of matter.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/migrated_lms/67e7cd10a31da_1743244560_43_T9_Sublimation.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/migrated_lms/67e7ce4b371aa_1743244875_43_T10_Latent heat of fusion and vaporisation.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/migrated_lms/67e7d118be160_1743245592_43_T12_Factors affecting change of state of matter.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/migrated_lms/67e7d1ad0b847_1743245741_43_T13_Evapoartion and factors affecting rate of evaporation.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/migrated_lms/680722abc9ff7_1745298091_43_Classification%20of%20solids%2C%20liquids%20and%20gases%20based%20on%20their%20properties.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/68a5575a91ceb_1755666266_43_Effect%20of%20temperature%20and%20pressure%20on%20diffusion%20.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/68a565a9c3511_1755669929_43_Kinetic%20Energy%20vs%20Interparticle%20Forces%20Why%20matter%20behaves%20differently.mp4' },
      { url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/68a56a75074e9_1755671157_43_Concept%20of%20interparticle%20space%20in%20matter.mp4' },
    ],
    voice_config: { language_preset: 'indian_english' },
    auto_regenerate: true,
    force_regenerate: false,
  };

  const openPodcast = (moduleName: string, showJoinConversation: boolean) => {
    const fn = (window as any).__openPodcastFeature as undefined | ((args: any) => void);
    fn?.({
      moduleId: ingestPayload.module_id,
      moduleName,
      showJoinConversation,
      ingestPayload,
    });
  };

  const Pills = ({ moduleName }: { moduleName: string }) => (
    <div className="course-details__pills">
      <button type="button" className="course-details__pill">
        <span className="material-symbols-outlined">description</span> Summary
      </button>
      <button type="button" className="course-details__pill" onClick={() => openPodcast(moduleName, false)}>
        <span className="material-symbols-outlined">podcasts</span> Podcast
      </button>
      <button type="button" className="course-details__pill" onClick={() => openPodcast(moduleName, true)}>
        <span className="material-symbols-outlined">forum</span> Join the Conversation
      </button>
      <button
        type="button"
        className="course-details__pill"
        onClick={() => {
          const returnTo = `/my-learning/${id}/lessons`;
          sessionStorage.setItem('mocktest:returnTo', returnTo);
          navigate('/check-your-knowledge');
        }}
      >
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
                  <Pills moduleName={mod.title} />
                </div>
              )}

              {isOpen && (
                <div className="course-details__module-body">
                  <div className="course-details__module-actions">
                    <Pills moduleName={mod.title} />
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

      <PodcastFeature ingestPayload={ingestPayload} />
    </div>
  );
};

export default LessonsTab;

