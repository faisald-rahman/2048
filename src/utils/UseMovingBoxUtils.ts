import { MovingBoxData } from '@components/MovingBox';

const isCanMovingBoxes = (
  flattenDatasRemaining: number,
  gridRows: number,
  gridColumns: number,
  gridDatas: Array<Array<MovingBoxData>>
) => {
  if (flattenDatasRemaining === 1) {
    for (let i = 0; i < gridRows; i++) {
      for (let j = 0; j < gridColumns; j++) {
        if (j < gridColumns - 1 && gridDatas[i][j].value === gridDatas[i][j + 1].value) return true;
        if (i < gridRows - 1 && gridDatas[i][j].value === gridDatas[i + 1][j].value) return true;
      }
    }
  } else return true;

  return false;
};

export { isCanMovingBoxes };
