import MovingBox, { MovingBoxData } from '@components/MovingBox';
import { memo } from 'react';

interface MovingBoxesProps {
  boxDatas?: Array<Array<MovingBoxData>>;
  moveDuration?: number;
}

const MovingBoxes = ({ boxDatas = [], moveDuration = 100 }: MovingBoxesProps) => {
  const boxes: JSX.Element[] = [];

  boxDatas
    .flat()
    .filter(data => data.value !== 0)
    .forEach(data => {
      boxes.push(
        <MovingBox
          key={`${data.posX}+${data.posY}`}
          posX={data.posX}
          posY={data.posY}
          targetX={data.targetX}
          targetY={data.targetY}
          value={data.value}
          moveDuration={moveDuration}
          state={data.state}
        />
      );
    });

  return boxes;
};

export default memo(MovingBoxes);
