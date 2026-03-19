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
  returnTo?: string;
};

type Attempt = {
  returnTo?: string;
};

type Stored = {
  returnTo?: string;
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

  const returnTo = useMemo(() => {
    const tryDecode = (v: string) => {
      try {
        return decodeURIComponent(v);
      } catch {
        return v;
      }
    };

    const fromSession = sessionStorage.getItem('mocktest:returnTo') || undefined;
    const rawAttempt = sessionStorage.getItem('mocktest:attempt');
    const rawStored = sessionStorage.getItem('mocktest:last');

    let fromAttempt: string | undefined;
    let fromStored: string | undefined;

    if (rawAttempt) {
      try {
        fromAttempt = (JSON.parse(rawAttempt) as Attempt)?.returnTo;
      } catch {
        // ignore
      }
    }
    if (rawStored) {
      try {
        fromStored = (JSON.parse(rawStored) as Stored)?.returnTo;
      } catch {
        // ignore
      }
    }

    const v = result?.returnTo || fromAttempt || fromStored || fromSession || '/my-learning';
    return typeof v === 'string' ? tryDecode(v) : '/my-learning';
  }, [result?.returnTo]);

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
                <button type="button" className="mts__view" onClick={() => navigate('/detailed-test-summary')}>View →</button>
              </div>
              <div className="mts__summarySmall">{result.total} Questions</div>
            </div>
          </div>

          <div className="mts__actions">
            <button className="btn btn-secondary px-4" onClick={() => navigate(returnTo)}>Return to lesson</button>
            <button
              className="btn btn-primary px-4"
              onClick={() => {
                sessionStorage.setItem('mocktest:returnTo', returnTo);
                navigate('/check-your-knowledge');
              }}
            >
              Take a New Test
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockTestSubmitted;

