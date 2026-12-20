import React, { useEffect, useState } from 'react';
import { SITE_CONTENT } from '../data/siteContent';
import { calculateElapsedTime } from '../utils/birthday';

interface CountdownBoxProps {
  visible: boolean;
}

export const CountdownBox: React.FC<CountdownBoxProps> = ({ visible }) => {
  const [elapsed, setElapsed] = useState(() =>
    calculateElapsedTime(SITE_CONTENT.birthDateIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsed(calculateElapsedTime(SITE_CONTENT.birthDateIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={`cnt-box ${visible ? 'scale1' : 'scale0'}`} id="countdown-box">
      <div className="cnt-title">{SITE_CONTENT.introSlide.countdownTitle}</div>
      <div className="cnt-sub">{SITE_CONTENT.introSlide.countdownSub}</div>
      <div className="cnt-row">
        <div className="cnt-unit cnt-unit-days">
          <div className="cnt-num" id="cnt-days">{elapsed.days}</div>
          <div className="cnt-lbl">Hari</div>
        </div>
        <div className="cnt-sep">:</div>
        <div className="cnt-unit">
          <div className="cnt-num" id="cnt-hours">{elapsed.hours}</div>
          <div className="cnt-lbl">Jam</div>
        </div>
        <div className="cnt-sep">:</div>
        <div className="cnt-unit">
          <div className="cnt-num" id="cnt-mins">{elapsed.mins}</div>
          <div className="cnt-lbl">Menit</div>
        </div>
        <div className="cnt-sep">:</div>
        <div className="cnt-unit">
          <div className="cnt-num" id="cnt-secs">{elapsed.secs}</div>
          <div className="cnt-lbl">Detik</div>
        </div>
      </div>
      <div className="cnt-foot">{SITE_CONTENT.introSlide.countdownFooter}</div>
    </div>
  );
};
