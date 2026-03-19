import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { type MockTestGeneratePayload } from '../../services/mocktest';
import './CheckYourKnowledge.scss';

const STATIC_PAYLOAD: MockTestGeneratePayload = {
  module_id: 'module-3',
  module_name: 'Mod Activity',
  files: [
    {
      url: 'https://bmzbbujw9kal.compat.objectstorage.ap-mumbai-1.oraclecloud.com/diksha-lms-bucket/681d8296619f4_1746764438_43_Extension%20of%20Euclid%27s%20Division%20Lemma%20for%20HCF%20%26%20LCM.mp4',
    },
  ],
  num_questions: '5',
  grade: '10',
  difficulty: 'easy',
};

const CheckYourKnowledge: React.FC = () => {
  const navigate = useNavigate();

  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | 'mixed'>('easy');
  const [numQuestions, setNumQuestions] = useState<'5' | '10' | '20'>('5');

  const [features, setFeatures] = useState({
    showHints: true,
    showExplanation: true,
    showCorrectAnswer: true,
    untimed: false,
  });

  const payload: MockTestGeneratePayload = useMemo(() => {
    return {
      ...STATIC_PAYLOAD,
      num_questions: numQuestions,
      difficulty,
    };
  }, [difficulty, numQuestions]);

  const onStart = async () => {
    const returnTo = sessionStorage.getItem('mocktest:returnTo') || '/my-learning';
    const timeLimitSec = Number(numQuestions) * 120; // 2 minutes per question
    sessionStorage.setItem(
      'mocktest:last',
      JSON.stringify({
        payload,
        features,
        returnTo,
        timeLimitSec,
      }),
    );
    navigate('/chapter-mock-test');
  };

  return (
    <div className="cyk">
      <div className="cyk__header">
        <h1>Check Your Knowledge</h1>
        <nav aria-label="breadcrumb mb-3">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/dashboard">Home</a></li>
            <li className="breadcrumb-item"><a href="/my-learning">My Learning</a></li>
            <li className="breadcrumb-item active" aria-current="page">Check Your Knowledge</li>
          </ol>
        </nav>
      </div>

      <div className="card-header d-flex justify-content-between align-items-center mb-3">
        <h5 className="know-chapter-name">Chapter : <span id="add-module-name">Chapter 1_Number Systems</span></h5>
        <div className="text-end">
          <button className="btn btn-primary px-4" onClick={() => void onStart()}>Start Test</button>
        </div>
      </div>
      <div className="cyk__grid">
        <div className="cyk__main">
          <div className="card cyk__card">
            <div className="card-body">
              <div className="cyk__block-title">Difficulty Level *</div>
              <div className="cyk__difficulty">
                <button type="button" className={`cyk__tile ${difficulty === 'easy' ? 'cyk__tile--active' : ''}`} onClick={() => setDifficulty('easy')}>
                  <div className="cyk__tile-title">Easy</div>
                  <div className="cyk__tile-sub">Basic Concepts</div>
                  <span className="material-symbols-outlined cyk__check">check_circle</span>
                </button>
                <button type="button" className={`cyk__tile ${difficulty === 'medium' ? 'cyk__tile--active' : ''}`} onClick={() => setDifficulty('medium')}>
                  <div className="cyk__tile-title">Medium</div>
                  <div className="cyk__tile-sub">Intermediates</div>
                  <span className="material-symbols-outlined cyk__check">check_circle</span>
                </button>
                <button type="button" className={`cyk__tile ${difficulty === 'hard' ? 'cyk__tile--active' : ''}`} onClick={() => setDifficulty('hard')}>
                  <div className="cyk__tile-title">Hard</div>
                  <div className="cyk__tile-sub">Challenging</div>
                  <span className="material-symbols-outlined cyk__check">check_circle</span>
                </button>
                <button type="button" className={`cyk__tile ${difficulty === 'mixed' ? 'cyk__tile--active' : ''}`} onClick={() => setDifficulty('mixed')}>
                  <div className="cyk__tile-title">Mixed</div>
                  <div className="cyk__tile-sub">All Types</div>
                  <span className="material-symbols-outlined cyk__check">check_circle</span>
                </button>
              </div>
            </div>
          </div>

          <div className="card cyk__card mt-3">
            <div className="card-body">
              <div className="cyk__block-title">Total Question *</div>
              <div className="cyk__questions">
                {(['5', '10', '20'] as const).map(n => (
                  <button
                    key={n}
                    type="button"
                    className={`cyk__qtile ${numQuestions === n ? 'cyk__qtile--active' : ''}`}
                    onClick={() => setNumQuestions(n)}
                  >
                    <div className="cyk__qnum">{n}</div>
                    <div className="cyk__qsub">Question</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="cyk__side">
          <div className="card cyk__card">
            <div className="card-body">
              <div className="cyk__block-title">Learning Features</div>
              <label className="cyk__chk">
                <input type="checkbox" checked={features.showHints} onChange={(e) => setFeatures(f => ({ ...f, showHints: e.target.checked }))} />
                <div>
                  <div className="cyk__chk-title">Show Hints</div>
                  <div className="cyk__chk-sub">Display helpful hints for each questions</div>
                </div>
              </label>
              <label className="cyk__chk">
                <input type="checkbox" checked={features.showExplanation} onChange={(e) => setFeatures(f => ({ ...f, showExplanation: e.target.checked }))} />
                <div>
                  <div className="cyk__chk-title">Show Explanation</div>
                  <div className="cyk__chk-sub">Display detailed explanations for answer</div>
                </div>
              </label>
              <label className="cyk__chk">
                <input type="checkbox" checked={features.showCorrectAnswer} onChange={(e) => setFeatures(f => ({ ...f, showCorrectAnswer: e.target.checked }))} />
                <div>
                  <div className="cyk__chk-title">Show Correct Answer</div>
                  <div className="cyk__chk-sub">Display the correct answer when wrong</div>
                </div>
              </label>
              <label className="cyk__chk">
                <input type="checkbox" checked={features.untimed} onChange={(e) => setFeatures(f => ({ ...f, untimed: e.target.checked }))} />
                <div>
                  <div className="cyk__chk-title">Make this an untimed test</div>
                  <div className="cyk__chk-sub">Without any countdown or automatic submission</div>
                </div>
              </label>

              <div className="cyk__summary">
                <div className="cyk__summary-title">Summary</div>
                <div className="cyk__summary-row">
                  <span>Difficulty</span>
                  <strong className="text-capitalize">{difficulty}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckYourKnowledge;

