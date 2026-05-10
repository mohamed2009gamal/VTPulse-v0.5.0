import React from 'react';
import './VtPulseLogo.css';

const sizeMap = {
  phone: {
    hex: 42,
    vt: 14,
    pulse: 14,
    copyWidth: 70,
    pulseSpacing: '1.4px'
  },
  navbar: {
    hex: 48,
    vt: 16,
    pulse: 20,
    copyWidth: 92,
    pulseSpacing: '2px'
  }
};

const VtPulseLogo = ({
  theme = 'dark',
  device = 'PC',
  className = ''
}) => {
  const isLightTheme = theme === 'light';
  const sizeConfig = device?.toLowerCase() === 'phone' ? sizeMap.phone : sizeMap.navbar;

  return (
    <div
      className={`vtpulse-logo ${isLightTheme ? 'vtpulse-logo--light' : 'vtpulse-logo--dark'} ${className}`.trim()}
      aria-label="VTPulse logo"
    >
      <div
        className="vtpulse-logo__hex-wrap"
        style={{
          width: `${sizeConfig.hex}px`,
          height: `${sizeConfig.hex}px`,
          flexBasis: `${sizeConfig.hex}px`
        }}
      >
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <g className="vtpulse-logo__spin1">
            <polygon
              points="24,2 44,13 44,35 24,46 4,35 4,13"
              stroke={isLightTheme ? '#00ff64' : '#1e8cff'}
              strokeWidth="1"
              fill="none"
              opacity={isLightTheme ? '0.35' : '0.4'}
              strokeDasharray="4 3"
            />
          </g>
          <polygon
            points="24,9 39,17.5 39,30.5 24,39 9,30.5 9,17.5"
            fill={isLightTheme ? '#00ff64' : '#1e8cff'}
            fillOpacity={isLightTheme ? '0.07' : '0.08'}
            stroke={isLightTheme ? '#00ff64' : '#1e8cff'}
            strokeWidth="1.2"
          />
        </svg>
        <span
          className="vtpulse-logo__vt-text"
          style={{
            fontSize: `${sizeConfig.vt}px`
          }}
        >
          V<span>T</span>
        </span>
      </div>

      <div
        className="vtpulse-logo__copy"
        style={{
          minWidth: `${sizeConfig.copyWidth}px`
        }}
      >
        <span
          className="vtpulse-logo__pulse-text"
          style={{
            fontSize: `${sizeConfig.pulse}px`,
            letterSpacing: sizeConfig.pulseSpacing
          }}
        >
          PULSE
        </span>
        <svg
          className="vtpulse-logo__ecg-mark"
          width="100%"
          height="10"
          viewBox="0 0 120 10"
          aria-hidden="true"
        >
          <path
            className="vtpulse-logo__ecg-glow"
            d="M0,5 L25,5 L30,5 L34,1 L38,9 L42,0 L46,10 L50,5 L58,5 L120,5"
            stroke={isLightTheme ? '#00ff64' : '#ff2828'}
            strokeWidth="3"
            fill="none"
          />
          <path
            className="vtpulse-logo__ecg-line"
            d="M0,5 L25,5 L30,5 L34,1 L38,9 L42,0 L46,10 L50,5 L58,5 L120,5"
            stroke={isLightTheme ? '#00ff64' : '#ff2828'}
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
};

export default VtPulseLogo;
