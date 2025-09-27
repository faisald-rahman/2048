import classNames from 'classnames';
import { ReactElement } from 'react';
import { getGridCss } from '@utils/GridUtils';

interface GridPosition {
  x: number;
  y: number;
}

interface GridSizeProps {
  xSize: number;
  ySize: number;
}

interface GridProps extends GridSizeProps {
  className?: string;
}

const ChildGrid = ({ xSize, ySize }: GridSizeProps) => {
  const grids: Array<ReactElement> = [];
  for (let i = 0; i < xSize * ySize; i++) {
    grids.push(<div key={`grid${i}`} />);
  }

  return grids;
};

const Grid = ({ className = '', xSize = 4, ySize = 4 }: GridProps) => {
  return (
    <div id="grid" className={classNames(getGridCss(ySize, xSize), className)}>
      {<ChildGrid xSize={xSize} ySize={ySize} />}
    </div>
  );
};

export default Grid;
export type { GridPosition };
