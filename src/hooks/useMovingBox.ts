import { MovingBoxData } from '@components/MovingBox';
import { MovingBoxState } from '@components/MovingBox/MovingBox';
import { GetMultipleRandomMemberFromArray, GetRandomMemberFromArray } from '@utils/RandomUtils';
import { isCanMovingBoxes } from '@utils/UseMovingBoxUtils';
import { deepCopy } from 'deep-copy-ts';
import { useState } from 'react';

interface UseMovingBoxProp {
  gridRows?: number;
  gridColumns?: number;
  onGetScore?: (score: number) => void;
  onNoMoves?: () => void;
}

enum MovingDirection {
  UP,
  DOWN,
  LEFT,
  RIGHT
}

let isMoving = false;

const useMovingBox = ({
  gridRows = 4,
  gridColumns = 4,
  onGetScore = () => {},
  onNoMoves = () => {}
}: Partial<UseMovingBoxProp> = {}) => {
  const [gridDatas, setGridDatas] = useState<Array<Array<MovingBoxData>>>([]);
  const [behindMergingGridDatas, setBehindMergingGridDatas] = useState<Array<MovingBoxData>>([]);
  const [totalMoves, setTotalMoves] = useState(0);

  const showNewBox = (datas: Array<Array<MovingBoxData>>, isShowOneBox = true) => {
    const tempGridDatas = deepCopy(datas);

    const values = [2, 4];

    const flattenDatas = tempGridDatas.flat().filter(grid => grid.value === 0);

    if (isShowOneBox) {
      const grid = GetRandomMemberFromArray(flattenDatas);

      tempGridDatas[grid.indexRow!][grid.indexColumn!].value = GetRandomMemberFromArray(values);
      tempGridDatas[grid.indexRow!][grid.indexColumn!].state = MovingBoxState.SHOWING;
    } else {
      const grids = GetMultipleRandomMemberFromArray(flattenDatas, flattenDatas.length > 1 ? 2 : 1);

      const grid1 = grids[0];

      tempGridDatas[grid1.indexRow!][grid1.indexColumn!].value = GetRandomMemberFromArray(values);
      tempGridDatas[grid1.indexRow!][grid1.indexColumn!].state = MovingBoxState.SHOWING;

      if (grids.length === 2) {
        const grid2 = grids[1];
        tempGridDatas[grid2.indexRow!][grid2.indexColumn!].value = GetRandomMemberFromArray(values);
        tempGridDatas[grid2.indexRow!][grid2.indexColumn!].state = MovingBoxState.SHOWING;
      }
    }

    setGridDatas(tempGridDatas);

    if (!isCanMovingBoxes(flattenDatas.length, gridRows, gridColumns, tempGridDatas)) {
      setTimeout(() => {
        onNoMoves();
      }, 100);
    }
  };

  const moveTheBoxes = (direction: MovingDirection, moveDuration: number = 100) => {
    if (isMoving) return;

    let score = 0;

    const tempGridDatas = deepCopy(gridDatas);
    const movingDatas = deepCopy(gridDatas);
    const afterMovingGridData = deepCopy(gridDatas);

    const startEffect = () => {
      isMoving = true;
      setGridDatas(movingDatas);
      setBehindMergingGridDatas([]);

      setTimeout(() => {
        isMoving = false;

        onGetScore(score);
        setGridDatas(afterMovingGridData);

        const tempMergeDatas: Array<MovingBoxData> = new Array<MovingBoxData>();

        let isThereEmptyGrid = false;
        for (let i = 0; i < afterMovingGridData.length; i++) {
          for (let j = 0; j < afterMovingGridData[i].length; j++) {
            const grid = afterMovingGridData[i][j];
            if (grid.state === MovingBoxState.MERGING) {
              const tempGrid = deepCopy(grid);
              tempGrid.value /= 2;

              tempMergeDatas.push(tempGrid);
            }

            grid.indexRow = i;
            grid.indexColumn = j;
            if (!isThereEmptyGrid && grid.value === 0) {
              isThereEmptyGrid = true;
            }
          }
        }

        if (isThereEmptyGrid) showNewBox(afterMovingGridData);
        if (tempMergeDatas.length > 0) setBehindMergingGridDatas(tempMergeDatas);
      }, moveDuration);
    };

    let isWillMovingBox = false;
    const isLeft = direction === MovingDirection.LEFT;
    const isRight = direction === MovingDirection.RIGHT;
    const isUp = direction === MovingDirection.UP;
    const isDown = direction === MovingDirection.DOWN;

    if (isLeft || isRight) {
      for (let i = 0; i < gridRows; i++) {
        let x = isLeft ? 0 : gridColumns - 1;

        while ((isLeft && x < gridColumns) || (isRight && x >= 0)) {
          const currentGrid = tempGridDatas[i][x];
          movingDatas[i][x].state = MovingBoxState.NONE;
          afterMovingGridData[i][x].state = MovingBoxState.NONE;

          if (isLeft && (x === 0 || currentGrid.value === 0)) {
            x++;
            continue;
          }

          if (isRight && (x === gridColumns - 1 || currentGrid.value === 0)) {
            x--;
            continue;
          }

          let x2 = isLeft ? x - 1 : x + 1;
          let newX = x2;
          const currentX = x;
          let comparedGrid: MovingBoxData | null = null;
          while ((isLeft && x2 >= 0) || (isRight && x2 < gridColumns)) {
            const otherGrid = tempGridDatas[i][x2];

            if (!otherGrid.isWillHaveNewValue) {
              if (otherGrid.value === 0) {
                newX = x2;
                comparedGrid = otherGrid;
                x2 = isLeft ? x2 - 1 : x2 + 1;
              } else if (otherGrid.value === currentGrid.value) {
                newX = x2;
                comparedGrid = otherGrid;
                break;
              } else {
                break;
              }
            } else {
              break;
            }
          }

          if (comparedGrid != null) {
            if (comparedGrid.value === 0) {
              isWillMovingBox = true;

              comparedGrid.value = currentGrid.value;
              currentGrid.value = 0;

              movingDatas[i][currentX].state = MovingBoxState.MOVING;
              movingDatas[i][currentX].targetX = comparedGrid.posX;
              movingDatas[i][currentX].targetY = comparedGrid.posY;

              afterMovingGridData[i][currentX].value = 0;
              afterMovingGridData[i][currentX].state = MovingBoxState.NONE;
              afterMovingGridData[i][newX].value = comparedGrid.value;
              afterMovingGridData[i][newX].state = MovingBoxState.NONE;
            } else if (comparedGrid.value === currentGrid.value) {
              isWillMovingBox = true;

              comparedGrid.value *= 2;
              comparedGrid.isWillHaveNewValue = true;
              currentGrid.value = 0;

              movingDatas[i][currentX].state = MovingBoxState.MOVING;
              movingDatas[i][currentX].targetX = comparedGrid.posX;
              movingDatas[i][currentX].targetY = comparedGrid.posY;

              afterMovingGridData[i][currentX].value = 0;
              afterMovingGridData[i][currentX].state = MovingBoxState.NONE;
              afterMovingGridData[i][newX].value = comparedGrid.value;
              afterMovingGridData[i][newX].state = MovingBoxState.MERGING;

              score += comparedGrid.value;
            }
          }

          x = isLeft ? x + 1 : x - 1;
        }
      }
    } else if (isUp || isDown) {
      for (let i = 0; i < gridColumns; i++) {
        let y = isUp ? 0 : gridRows - 1;
        while ((isUp && y < gridRows) || (isDown && y >= 0)) {
          const currentGrid = tempGridDatas[y][i];
          movingDatas[y][i].state = MovingBoxState.NONE;
          afterMovingGridData[y][i].state = MovingBoxState.NONE;

          if (isUp && (y === 0 || currentGrid.value === 0)) {
            y++;
            continue;
          }

          if (isDown && (y === gridRows - 1 || currentGrid.value === 0)) {
            y--;
            continue;
          }

          let y2 = isUp ? y - 1 : y + 1;
          let newY = y2;
          const currentY = y;
          let comparedGrid: MovingBoxData | null = null;
          while ((isUp && y2 >= 0) || (isDown && y2 < gridRows)) {
            const otherGrid = tempGridDatas[y2][i];

            if (!otherGrid.isWillHaveNewValue) {
              if (otherGrid.value === 0) {
                newY = y2;
                comparedGrid = otherGrid;
                y2 = isUp ? y2 - 1 : y2 + 1;
              } else if (otherGrid.value === currentGrid.value) {
                newY = y2;
                comparedGrid = otherGrid;
                break;
              } else {
                break;
              }
            } else {
              break;
            }
          }

          if (comparedGrid != null) {
            if (comparedGrid.value === 0) {
              isWillMovingBox = true;

              comparedGrid.value = currentGrid.value;
              currentGrid.value = 0;

              movingDatas[currentY][i].state = MovingBoxState.MOVING;
              movingDatas[currentY][i].targetX = comparedGrid.posX;
              movingDatas[currentY][i].targetY = comparedGrid.posY;

              afterMovingGridData[currentY][i].value = 0;
              afterMovingGridData[currentY][i].state = MovingBoxState.NONE;
              afterMovingGridData[newY][i].value = comparedGrid.value;
            } else if (comparedGrid.value === currentGrid.value) {
              isWillMovingBox = true;

              comparedGrid.value *= 2;
              comparedGrid.isWillHaveNewValue = true;
              currentGrid.value = 0;

              movingDatas[currentY][i].state = MovingBoxState.MOVING;
              movingDatas[currentY][i].targetX = comparedGrid.posX;
              movingDatas[currentY][i].targetY = comparedGrid.posY;

              afterMovingGridData[currentY][i].value = 0;
              afterMovingGridData[currentY][i].state = MovingBoxState.NONE;
              afterMovingGridData[newY][i].value = comparedGrid.value;
              afterMovingGridData[newY][i].state = MovingBoxState.MERGING;

              score += comparedGrid.value;
            }
          }

          y = isUp ? y + 1 : y - 1;
        }
      }
    }

    if (isWillMovingBox) {
      startEffect();
      setTotalMoves(totalMoves + 1);
    }
  };

  const hideAllBoxes = (hideDuration: number = 100) => {
    isMoving = true;

    const tempGridDatas = deepCopy(gridDatas);

    tempGridDatas.forEach(datas => {
      datas.forEach(data => {
        data.state = MovingBoxState.HIDING;
      });
    });

    setGridDatas(tempGridDatas);
    setBehindMergingGridDatas([]);

    setTimeout(() => {
      isMoving = false;

      tempGridDatas.forEach(datas => {
        datas.forEach(data => {
          data.state = MovingBoxState.NONE;
          data.value = 0;
        });
      });

      showNewBox(tempGridDatas, false);
    }, hideDuration);
  };

  return {
    gridDatas,
    behindMergingGridDatas,
    totalMoves,
    isMoving,
    setGridDatas,
    setBehindMergingGridDatas,
    setTotalMoves,
    showNewBox,
    moveTheBoxes,
    hideAllBoxes
  };
};

export default useMovingBox;
export { MovingDirection };
