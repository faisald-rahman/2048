import classNames from 'classnames';
import { Typography } from 'antd';
import {
  getColors,
  getDropShadow,
  getHidingCss,
  getMergingCss,
  getMovingBoxCss,
  getMovingCss,
  getPositionCss,
  getShowingCss
} from '@utils/MovingBoxUtils';
import { useEffect, useRef } from 'react';

enum MovingBoxState {
  NONE,
  SHOWING,
  MOVING,
  MERGING,
  HIDING
}

interface MovingBoxData {
  value: number;
  indexRow?: number;
  indexColumn?: number;
  posX: number;
  posY: number;
  targetX?: number;
  targetY?: number;
  moveDuration?: number;
  isWillHaveNewValue?: boolean;
  state?: MovingBoxState;
}

interface MovingBoxProps extends MovingBoxData {
  className?: string;
}

const MovingBox = ({
  className = '',
  value = 2,
  posX = 0,
  posY = 0,
  targetX = 0,
  targetY = 0,
  moveDuration = 100,
  state = MovingBoxState.NONE
}: MovingBoxProps) => {
  const textRef = useRef(null);

  useEffect(() => {
    const length = value.toString().length;
    let currentTextSize = window.getComputedStyle(textRef.current!, null).getPropertyValue('font-size');

    if (length > 4) {
      let scale = 1;
      switch (length) {
        case 5:
          scale = 0.9;
          break;
        case 6:
          scale = 0.8;
          break;
        default:
          scale = 0.75;
          break;
      }

      currentTextSize = parseFloat(currentTextSize) * scale + 'px';
    }

    // setTextSize(currentTextSize + ' !important');
    (textRef.current as unknown as HTMLElement).style.setProperty('font-size', currentTextSize, 'important');
  }, [value]);

  return (
    <div
      className={classNames(
        getMovingBoxCss(),
        state !== MovingBoxState.MOVING ? getPositionCss(posX, posY) : '',
        state === MovingBoxState.SHOWING ? getShowingCss(moveDuration * 2) : '',
        state === MovingBoxState.HIDING ? getHidingCss(moveDuration) : '',
        state === MovingBoxState.MOVING ? getMovingCss(posX, posY, targetX, targetY, moveDuration) : '',
        state === MovingBoxState.MERGING ? getMergingCss(moveDuration * 2) : '',
        className
      )}
      style={{
        backgroundColor: getColors(value),
        boxShadow: getDropShadow(value)
      }}
    >
      <Typography.Text
        ref={textRef}
        className="!text-white !text-4xl text-center [@media(max-height:710px),_(max-width:431px)]:!text-xl"
      >
        {value}
      </Typography.Text>
    </div>
  );
};

export default MovingBox;
export type { MovingBoxData };
export { MovingBoxState };
