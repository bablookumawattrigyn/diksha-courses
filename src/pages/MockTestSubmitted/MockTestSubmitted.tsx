import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import './MockTestSubmitted.scss';

type Result = {
  correct: number;
  incorrect: number;
  unattempted: number;
  scorePct: number;
  total: number;
  topicName: string;
};

const MockTestSubmitted: React.FC = () => {
  const navigate = useNavigate();
  const result = useMemo(() => {
    const raw = sessionStorage.getItem('mocktest:result');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Result;
    } catch {
      return null;
    }
  }, []);

  if (!result) {
    return (
      <div className="mts">
        <h1>Mock Test</h1>
        <div className="card">
          <div className="card-body">No result found. Please take a test first.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="mts">
      <div className="mts__title">Mock Test: {result.topicName}</div>
      <div className="card mts__card">
        <div className="card-body">
          <div className="mts__success">Test Submitted Successfully !</div>

          <div className="mts__stats">
            <div className="mts__stat mts__stat--ok">
              <div className="mts__statLabel">Correct Answers</div>
              <div className="mts__statValue">{result.correct}</div>
            </div>
            <div className="mts__stat mts__stat--bad">
              <div className="mts__statLabel">Incorrect Answers</div>
              <div className="mts__statValue">{result.incorrect}</div>
            </div>
            <div className="mts__stat mts__stat--na">
              <div className="mts__statLabel">Unattempted</div>
              <div className="mts__statValue">{result.unattempted}</div>
            </div>
            <div className="mts__stat mts__stat--score">
              <div className="mts__statLabel">Score</div>
              <div className="mts__statValue">{result.scorePct}%</div>
            </div>
          </div>

          <div className="card mts__summary">
            <div className="card-body">
              <div className="mts__summaryTitle">Detailed Test Summary</div>
              <div className="mts__summaryRow">
                <span>Topic Name: {result.topicName}</span>
                <a href="/chapter-mock-test" className="mts__view">View →</a>
              </div>
              <div className="mts__summarySmall">{result.total} Questions</div>
            </div>
          </div>

          <div className="mts__actions">
            <button className="btn btn-secondary px-4" onClick={() => navigate(-1)}>Return to lesson</button>
            <button className="btn btn-primary px-4" onClick={() => navigate('/check-your-knowledge?id=760&section=3859')}>Take a New Test</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockTestSubmitted;

