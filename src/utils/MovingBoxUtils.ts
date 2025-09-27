import { css, keyframes } from '@emotion/css';

const getMovingBoxCss = () => {
  return css`
    position: absolute;
    width: 102px;
    height: 102px;
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 12px;

    @media (min-height: 1200px) {
      width: 120px;
      height: 120px;
    }

    @media (max-height: 846px), (max-width: 431px) {
      width: 70px;
      height: 70px;
    }

    @media (max-height: 710px), (max-width: 385px) {
      width: 58px;
      height: 58px;
    }
  `;
};

const getMovingCss = (posX: number, posY: number, targetX: number, targetY: number, moveDuration: number = 100) => {
  const anim = keyframes`
    0% {
      opacity: 1;
      left: ${posX}px;
      top: ${posY}px;
    }
    100% {
      opacity: 1;
      left: ${targetX}px;
      top: ${targetY}px;
    }
  `;

  return css`
    opacity: 0;
    z-index: 10;
    animation: ${anim} ${moveDuration}ms ease forwards;
  `;
};

const getPositionCss = (posX: number, posY: number) => {
  return css`
    left: ${posX}px;
    top: ${posY}px;
  `;
};

const getShowingCss = (showDuration: number) => {
  const anim = keyframes`
    0% {
      opacity: 0;
      -webkit-transform: scale(0);
      -moz-transform: scale(0);
      transform: scale(0);
    }
    100% {
      opacity: 1;
      -webkit-transform: scale(1);
      -moz-transform: scale(1);
      transform: scale(1);
    }`;

  return css`
    animation: ${anim} ${showDuration}ms ease 100ms backwards;
  `;
};

const getHidingCss = (showDuration: number) => {
  const anim = keyframes`
    0% {
      opacity: 1;
      -webkit-transform: scale(1);
      -moz-transform: scale(1);
      transform: scale(1);
    }
    100% {
      opacity: 1;
      -webkit-transform: scale(0);
      -moz-transform: scale(0);
      transform: scale(0);
    }`;

  return css`
    animation: ${anim} ${showDuration}ms ease 100ms forwards;
  `;
};

const getMergingCss = (mergeDuration: number) => {
  const anim = keyframes`
    0% {
        -webkit-transform: scale(0);
        -moz-transform: scale(0);
        transform: scale(0);
    }
    50% {
        -webkit-transform: scale(1.2);
        -moz-transform: scale(1.2);
        transform: scale(1.2);
    }
    100% {
        -webkit-transform: scale(1);
        -moz-transform: scale(1);
        transform: scale(1);
    }
  `;

  return css`
    z-index: 20;
    -webkit-animation: ${anim} ${mergeDuration}ms ease 100ms;
    -moz-animation: ${anim} ${mergeDuration}ms ease 100ms;
    animation: ${anim} ${mergeDuration}ms ease 100ms;
    -webkit-animation-fill-mode: backwards;
    -moz-animation-fill-mode: backwards;
    animation-fill-mode: backwards;
  `;
};

const getColors = (value: number = 2) => {
  switch (value) {
    case 2:
      return '#87BFB4';
    case 4:
      return '#5E4B51';
    case 8:
      return '#F96160';
    case 16:
      return '#F7B666';
    case 32:
      return '#00C1EC';
    case 64:
      return '#4DF061';
    case 128:
      return '#00424B';
    case 256:
      return '#596F7D';
    case 512:
      return '#D7CCB0';
    case 1024:
      return '#90D4D3';
    default:
      return '#FA6136';
  }
};

const getDropShadow = (value: number = 2) => {
  switch (value) {
    case 2:
      return '0px 5px 0px 0px #5C7B76';
    case 4:
      return '0px 5px 0px 0px #3D3135';
    case 8:
      return '0px 5px 0px 0px #A13F3C';
    case 16:
      return '0px 5px 0px 0px #A07743';
    case 32:
      return '0px 5px 0px 0px #0080A4';
    case 64:
      return '0px 5px 0px 0px #2F9F38';
    case 128:
      return '0px 5px 0px 0px #002D32';
    case 256:
      return '0px 5px 0px 0px #3C454E';
    case 512:
      return '0px 5px 0px 0px #966A4F';
    case 1024:
      return '0px 5px 0px 0px #548C8B';
    default:
      return '0px 5px 0px 0px #A44021';
  }
};

export {
  getMovingBoxCss,
  getMovingCss,
  getPositionCss,
  getShowingCss,
  getHidingCss,
  getMergingCss,
  getColors,
  getDropShadow
};
