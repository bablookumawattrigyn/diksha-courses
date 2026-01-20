import React from 'react';
import { useAppSelector } from '../../../../store/hooks';
import CloseIcon from '@mui/icons-material/Close';
import Skeleton from '../../../../components/Skeleton';
import './ScoreGroupPopup.scss';

interface ScoreGroupPopupProps {
  token: string;
  selectedCourse: { id: string | number; name: string } | null;
}

const ScoreGroupPopup: React.FC<ScoreGroupPopupProps> = ({ token, selectedCourse }) => {
  // This would be managed by Redux state - for now, simplified
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      {isOpen && (
        <div className="score-popup-overlay" onClick={() => setIsOpen(false)}>
          <div className="score-popup" onClick={(e) => e.stopPropagation()}>
            <button className="score-popup__close" onClick={() => setIsOpen(false)}>
              <CloseIcon />
            </button>
            <div className="score-popup__content">
              <h3>Students with this score</h3>
              {/* Popup content will be implemented with Redux */}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ScoreGroupPopup;
