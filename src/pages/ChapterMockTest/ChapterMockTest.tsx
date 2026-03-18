import React, { useEffect, useMemo, useState } from 'react';
import './ChapterMockTest.scss';

type Question = {
  question_text: string;
  choices: string[];
  answer_index: number;
  hint?: string;
  explanation?: string;
};

type Stored = {
  features: { showHints: boolean; showExplanation: boolean; showCorrectAnswer: boolean; untimed: boolean };
  res: { questions: Question[] };
};

function formatTime(s: number) {
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

const ChapterMockTest: React.FC = () => {
  const stored = useMemo(() => {
    const raw = sessionStorage.getItem('mocktest:last');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Stored;
    } catch {
      return null;
    }
  }, []);

  const questions = stored?.res?.questions || [];
  const features = stored?.features || { showHints: true, showExplanation: true, showCorrectAnswer: true, untimed: false };

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [showHint, setShowHint] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);

  useEffect(() => {
    if (features.untimed) return;
    const t = window.setInterval(() => setSecondsLeft(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => window.clearInterval(t);
  }, [features.untimed]);

  const q = questions[idx];
  const selected = answers[idx] ?? null;

  if (!questions.length) {
    return (
      <div className="cmt">
        <h1>Check Your Knowledge</h1>
        <div className="card">
          <div className="card-body">No questions loaded. Please go back and click Start Test.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="cmt">
      <div className="cmt__top">
        <div>
          <h1 className="mb-0">Check Your Knowledge</h1>
          <div className="cmt__chapter">Chapter 1_ Real Numbers</div>
        </div>
        {!features.untimed ? (
          <div className="cmt__timer">
            <span className="material-symbols-outlined">schedule</span>
            <span>{formatTime(secondsLeft)}</span>
            <button className="btn btn-primary btn-sm px-3">Submit Test</button>
          </div>
        ) : (
          <button className="btn btn-primary btn-sm px-3">Submit Test</button>
        )}
      </div>

      <div className="cmt__progress">
        {questions.map((_, i) => (
          <div key={i} className={`cmt__seg ${i <= idx ? 'cmt__seg--active' : ''}`} />
        ))}
      </div>

      <div className="card cmt__card">
        <div className="card-body">
          <div className="cmt__qhead d-flex justify-content-between align-items-center">
            <div className="fw-semibold">Question {idx + 1} of {questions.length}</div>
            {features.showHints ? (
              <button className="btn btn-outline-warning btn-sm cmt__hint" onClick={() => setShowHint(v => !v)}>
                <span className="material-symbols-outlined">lightbulb</span> Get Hint
              </button>
            ) : null}
          </div>

          <div className="cmt__qtext">{q.question_text}</div>

          {features.showHints && showHint && q.hint ? (
            <div className="cmt__hintbox">{q.hint}</div>
          ) : null}

          <div className="cmt__choices">
            {q.choices.map((c, i) => (
              <label key={i} className={`cmt__choice ${selected === i ? 'cmt__choice--sel' : ''}`}>
                <input
                  type="radio"
                  name={`q-${idx}`}
                  checked={selected === i}
                  onChange={() => setAnswers(a => ({ ...a, [idx]: i }))}
                />
                <span className="cmt__choiceText">{c}</span>
              </label>
            ))}
          </div>

          {features.showExplanation && selected !== null && q.explanation ? (
            <div className="cmt__explain">
              <strong>Explanation:</strong> {q.explanation}
            </div>
          ) : null}
        </div>
      </div>

      <div className="cmt__nav">
        <button className="btn btn-secondary px-4" disabled={idx === 0} onClick={() => { setIdx(i => Math.max(0, i - 1)); setShowHint(false); }}>
          &lt; Previous
        </button>
        <button className="btn btn-primary px-4" disabled={idx === questions.length - 1} onClick={() => { setIdx(i => Math.min(questions.length - 1, i + 1)); setShowHint(false); }}>
          Next &gt;
        </button>
      </div>
    </div>
  );
};

export default ChapterMockTest;

