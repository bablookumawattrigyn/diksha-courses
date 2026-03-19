import React, { useMemo } from 'react';
import Modal from '../Modal';
import { usePodcastFeature, type PodcastFeatureOpenArgs } from './usePodcastFeature';
import './PodcastFeature.scss';

type Props = {
  ingestPayload: PodcastFeatureOpenArgs['ingestPayload'];
};

const PodcastFeature: React.FC<Props> = ({ ingestPayload }) => {
  const feature = usePodcastFeature();

  const joinText = useMemo(() => {
    switch (feature.mode) {
      case 'playing_intro':
        return 'Playing intro...';
      case 'listening_waiting':
      case 'listening_active':
        return 'Speak now...';
      case 'processing':
        return 'Processing...';
      case 'playing_answer':
        return 'Playing answer...';
      default:
        return 'Join Conversation';
    }
  }, [feature.mode]);

  return (
    <>
      <Modal open={feature.modalOpen} title="Chapter Podcast" onClose={feature.closeAll} width={520}>
        <h3 className="podcast-feature__chapter">{feature.chapterName}</h3>
        <div className="podcast-feature__loading">
          <div className="podcast-feature__spinner" />
          <div className="podcast-feature__loading-title"><strong>Generating Podcast</strong></div>
          <div className="podcast-feature__loading-sub">This may take a few minutes...</div>
        </div>
        {feature.qaStatusText ? <div className="podcast-feature__error">{feature.qaStatusText}</div> : null}
      </Modal>

      {feature.popupVisible ? (
        <div className="podcast-popup" id="podcast-features-popup">
          <div className="podcast-popup__head">
            <p className="podcast-popup__now">
              Now Playing Podcast
              <span className="material-symbols-outlined ms-2">info</span>
            </p>
            <button type="button" className="podcast-popup__close" onClick={feature.closeAll} aria-label="Close podcast">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="podcast-popup__body">

            <audio
              ref={feature.podcastAudioRef}
              id="podcastAudio"
              style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none', clip: 'rect(0,0,0,0)' }}
              onTimeUpdate={feature.onTimeUpdate}
              onPlay={feature.onPlay}
              onPause={feature.onPause}
              onEnded={feature.onPause}
            />
            <div className="podcast-popup__play-box">
              <h4 className="podcast-popup__module">{feature.chapterName}</h4>
              <div
                className={`podcast-popup__wave${feature.isPodcastPlaying ? ' podcast-popup__wave--playing' : ''}`}
                id="podcastWaveform"
              >
                {Array.from({ length: 15 }).map((_, i) => (
                  <span key={i} className="podcast-popup__bar" />
                ))}
              </div>
              <div className="podcast-popup__controls">
                <button type="button" className="podcast-popup__ctrl" onClick={() => void feature.togglePlay()} id="playBtn">
                  <span className="material-symbols-outlined">{feature.isPodcastPlaying ? 'pause' : 'play_arrow'}</span>
                </button>
                <button type="button" className="podcast-popup__ctrl" onClick={feature.toggleMute} id="muteBtn">
                  <span className="material-symbols-outlined">{feature.isPodcastMuted ? 'volume_off' : 'volume_up'}</span>
                </button>
                <button type="button" className="podcast-popup__ctrl" onClick={() => void feature.replay()} id="replayBtn">
                  <span className="material-symbols-outlined">replay</span>
                </button>
              </div>

              {feature.showJoinConversation ? (
                <button
                  type="button"
                  className={`btn podcast-popup__join podcast-popup__join--${feature.mode}`}
                  id="joinConversationBtn"
                  disabled={!feature.joinEnabled}
                  onClick={() => void feature.onJoinConversationClick()}
                >
                  {joinText}
                </button>
              ) : null}
            </div>
            <div id="qaStatusText" className="podcast-popup__status">
              {feature.qaStatusText}
            </div>

            <div className="podcast-popup__progress">
              <span className="podcast-popup__time">{feature.currentTimeText}</span>
              <div className="podcast-popup__barwrap">
                <div className="podcast-popup__fill" style={{ width: `${feature.progressPct}%` }} />
              </div>
              <span className="podcast-popup__time">{feature.totalTimeText}</span>
            </div>
          </div>
        </div>
      ) : null}

      {/* Bridge: expose an imperative open handler via window for clean use in LessonsTab */}
      <PodcastFeatureBridge
        onOpen={(args) => feature.open({ ...args, ingestPayload })}
      />
    </>
  );
};

const PodcastFeatureBridge: React.FC<{ onOpen: (args: PodcastFeatureOpenArgs) => void }> = ({ onOpen }) => {
  (window as any).__openPodcastFeature = onOpen;
  return null;
};

export default PodcastFeature;

