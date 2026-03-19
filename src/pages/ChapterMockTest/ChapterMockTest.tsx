import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateMockTest, type MockTestQuestion } from '../../services/mocktest';
import './ChapterMockTest.scss';

type Stored = {
  features: { showHints: boolean; showExplanation: boolean; showCorrectAnswer: boolean; untimed: boolean };
  payload: any;
  returnTo?: string;
};

function formatTime(s: number) {
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

const ChapterMockTest: React.FC = () => {
  const navigate = useNavigate();
  const stored = useMemo(() => {
    const raw = sessionStorage.getItem('mocktest:last');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Stored;
    } catch {
      return null;
    }
  }, []);

  const features = stored?.features || { showHints: true, showExplanation: true, showCorrectAnswer: true, untimed: false };
  const payload = stored?.payload;
  const returnTo = stored?.returnTo || '/my-learning';

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<MockTestQuestion[]>([]);

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [showHint, setShowHint] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        if (!payload) throw new Error('Missing payload. Please go back and click Start Test.');
        setLoading(true);
        const res = await generateMockTest(payload);
        if (!mounted) return;
        setQuestions(res.questions || []);
        setError(null);
      } catch (e: any) {
        if (!mounted) return;
        setError(String(e?.message || e));
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [payload]);

  useEffect(() => {
    if (features.untimed) return;
    const t = window.setInterval(() => setSecondsLeft(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => window.clearInterval(t);
  }, [features.untimed]);

  const q = questions[idx];
  const selected = answers[idx] ?? null;
  const reveal = !!revealed[idx] && features.showCorrectAnswer;
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  if (loading) {
    return (
      <div className="cmt">
        <div className="cmt__top">
          <div>
            <h1 className="mb-0">Check Your Knowledge</h1>
            <div className="cmt__chapter">Chapter 1_ Number Systems</div>
          </div>
        </div>
        <div className="card cmt__card">
          <div className="card-body cmt__loading">
            <div>Loading test...</div>
            <div className="cmt__spinner" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !questions.length) {
    return (
      <div className="cmt">
        <h1>Check Your Knowledge</h1>
        <div className="card">
          <div className="card-body">{error || 'No questions loaded. Please go back and click Start Test.'}</div>
        </div>
      </div>
    );
  }

  const submit = () => {
    const total = questions.length;
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    questions.forEach((qq, i) => {
      const a = answers[i];
      if (a === null || a === undefined) {
        unattempted += 1;
      } else if (a === qq.answer_index) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    });
    const scorePct = total ? Math.round((correct / total) * 100) : 0;
    sessionStorage.setItem(
      'mocktest:attempt',
      JSON.stringify({
        topicName: 'Chapter 1_ Real Numbers',
        questions,
        answers,
        showCorrectAnswer: !!features.showCorrectAnswer,
        returnTo,
      }),
    );
    sessionStorage.setItem(
      'mocktest:result',
      JSON.stringify({
        correct,
        incorrect,
        unattempted,
        scorePct,
        total,
        topicName: 'Chapter 1_ Real Numbers',
        returnTo,
      }),
    );
    navigate('/mock-test-submitted');
  };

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
            <button className="btn btn-primary btn-sm px-3" onClick={submit}>Submit Test</button>
          </div>
        ) : (
          <button className="btn btn-primary btn-sm px-3" onClick={submit}>Submit Test</button>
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
              <button
                key={i}
                type="button"
                className={[
                  'cmt__choice',
                  selected === i ? 'cmt__choice--sel' : '',
                  reveal && i === q.answer_index ? 'cmt__choice--correct' : '',
                  reveal && selected === i && selected !== q.answer_index ? 'cmt__choice--wrong' : '',
                ].join(' ')}
                onClick={() => {
                  if (selected !== null) return;
                  setAnswers(a => ({ ...a, [idx]: i }));
                  setRevealed(r => ({ ...r, [idx]: true }));
                }}
              >
                <span className="cmt__letter">({letters[i] || String(i + 1)})</span>
                <span className="cmt__choiceText">{c}</span>
                {reveal && i === q.answer_index ? (
                  <span className="material-symbols-outlined cmt__icon cmt__icon--ok">check_circle</span>
                ) : null}
                {reveal && selected === i && selected !== q.answer_index ? (
                  <span className="material-symbols-outlined cmt__icon cmt__icon--bad">cancel</span>
                ) : null}
              </button>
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

