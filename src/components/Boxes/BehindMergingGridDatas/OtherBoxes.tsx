import MovingBox, { MovingBoxData } from '@components/MovingBox';
import { memo } from 'react';

interface OtherBoxes {
  boxDatas?: Array<MovingBoxData>;
}

const OtherBoxes = ({ boxDatas = [] }: OtherBoxes) => {
  const boxes: JSX.Element[] = [];

  boxDatas.forEach(data => {
    boxes.push(
      <MovingBox key={`Merge${data.posX}+${data.posY}`} posX={data.posX} posY={data.posY} value={data.value} />
    );
  });

  return boxes;
};

export default memo(OtherBoxes);
