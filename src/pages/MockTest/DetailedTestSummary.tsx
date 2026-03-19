import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import './DetailedTestSummary.scss';

type Attempt = {
  topicName: string;
  questions: Array<{
    question_text: string;
    choices: string[];
    answer_index: number;
    explanation?: string;
  }>;
  answers: Record<number, number | null>;
  showCorrectAnswer: boolean;
  returnTo: string;
};

const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

const DetailedTestSummary: React.FC = () => {
  const navigate = useNavigate();
  const attempt = useMemo(() => {
    const raw = sessionStorage.getItem('mocktest:attempt');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Attempt;
    } catch {
      return null;
    }
  }, []);

  if (!attempt) {
    return (
      <div className="dts">
        <h1>Detailed Test Summary</h1>
        <div className="card">
          <div className="card-body">No test summary found. Please take a test first.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dts">
      <div className="dts__top">
        <div>
          <h1 className="mb-0">Detailed Test Summary</h1>
          <div className="dts__sub">Chapter Name : {attempt.topicName}</div>
          <div className="dts__subSmall">{attempt.questions.length} Questions</div>
        </div>
        <button className="btn btn-link dts__back" onClick={() => navigate(-1)}>&lt; Back</button>
      </div>

      <div className="dts__list">
        {attempt.questions.map((q, qi) => {
          const selected = attempt.answers[qi] ?? null;
          return (
            <div key={qi} className="card dts__qcard">
              <div className="card-body">
                <div className="dts__qtitle">{qi + 1}. {q.question_text}</div>

                <div className="dts__choices">
                  {q.choices.map((c, ci) => {
                    const reveal = attempt.showCorrectAnswer;
                    const isCorrect = reveal && ci === q.answer_index;
                    const isWrong = reveal && selected === ci && selected !== q.answer_index;
                    return (
                      <div
                        key={ci}
                        className={[
                          'dts__choice',
                          selected === ci ? 'dts__choice--sel' : '',
                          isCorrect ? 'dts__choice--correct' : '',
                          isWrong ? 'dts__choice--wrong' : '',
                        ].join(' ')}
                      >
                        <span className="dts__letter">({letters[ci] || String(ci + 1)})</span>
                        <span className="dts__text">{c}</span>
                        {isCorrect ? <span className="material-symbols-outlined dts__icon dts__icon--ok">check_circle</span> : null}
                        {isWrong ? <span className="material-symbols-outlined dts__icon dts__icon--bad">cancel</span> : null}
                      </div>
                    );
                  })}
                </div>

                {attempt.showCorrectAnswer && q.explanation ? (
                  <div className="dts__explain">
                    <strong>Explanation</strong>
                    <div>{q.explanation}</div>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="dts__actions">
        <button className="btn btn-secondary px-4" onClick={() => navigate(attempt.returnTo)}>Return to lesson</button>
      </div>
    </div>
  );
};

export default DetailedTestSummary;

