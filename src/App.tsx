import './App.css';
import Grid from '@components/Grid';
import ScoreInfo from '@components/Texts/ScoreInfo';
import { useCallback, useEffect, useRef, useState } from 'react';
import { deepCopy } from 'deep-copy-ts';
import GameConfig from '@const/GameConfig';
import useMovingBox, { MovingDirection } from '@hooks/useMovingBox';
import { Typography } from 'antd';
import NewGameModal from '@components/NewGameModal';
import MovingBoxes from '@components/Boxes/MovingBoxes';
import OtherBoxes from '@components/Boxes/BehindMergingGridDatas';
import { MovingBoxState } from '@components/MovingBox/MovingBox';
import GameOver from '@components/Texts/GameOver';
import NewGameButton from '@components/Buttons/NewGameButton';
import classNames from 'classnames';
import useMobileSwipe from '@hooks/useMobileSwipe';

let isKeyDown = false;
let isDoneInitSetup = false;

const highScore = parseInt(localStorage.getItem('score') || '0');

function App() {
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(highScore);
  const [isNewGameModalOpen, setIsNewGameModalOpen] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameOverHeight, setGameOverHeight] = useState('');

  const mainRef = useRef(null);
  const gridContainerRef = useRef(null);

  const {
    gridDatas,
    behindMergingGridDatas,
    totalMoves,
    setGridDatas,
    setBehindMergingGridDatas,
    setTotalMoves,
    showNewBox,
    moveTheBoxes,
    hideAllBoxes
  } = useMovingBox({
    gridRows: GameConfig.gridRows,
    gridColumns: GameConfig.gridColumns,
    onGetScore: (value: number) => {
      const total = score + value;
      setScore(total);

      if (total > bestScore) {
        setBestScore(total);
        localStorage.setItem('score', total.toString());
      }
    },
    onNoMoves: () => setIsGameOver(true)
  });

  useMobileSwipe({
    onSwipe: swipeDirection => {
      if (isNewGameModalOpen) return;

      switch (swipeDirection) {
        case 'left':
          handleSwipeLeft();
          break;
        case 'right':
          handleSwipeRight();
          break;
        case 'up':
          handleSwipeUp();
          break;
        case 'down':
          handleSwipeDown();
          break;
      }
    }
  });

  const setupGameOverHeightContainer = () => {
    const main = (mainRef.current as unknown as HTMLElement).getBoundingClientRect();
    const gridContainer = (gridContainerRef.current as unknown as HTMLElement).getBoundingClientRect();

    const height = (main.height - gridContainer.height) / 2;
    setGameOverHeight(height + 'px');
  };

  const handleClickNewGameButton = () => setIsNewGameModalOpen(true);

  const handleClickOkNewGameModal = () => {
    hideAllBoxes(GameConfig.defaultAnimDuration);
    setIsNewGameModalOpen(false);
    setScore(0);
    setTotalMoves(0);
    setIsGameOver(false);
  };

  const handleClickCancelNewGameModal = () => setIsNewGameModalOpen(false);

  const handleSwipeLeft = () => moveTheBoxes(MovingDirection.LEFT, GameConfig.defaultAnimDuration);

  const handleSwipeRight = () => moveTheBoxes(MovingDirection.RIGHT, GameConfig.defaultAnimDuration);

  const handleSwipeUp = () => moveTheBoxes(MovingDirection.UP, GameConfig.defaultAnimDuration);

  const handleSwipeDown = () => moveTheBoxes(MovingDirection.DOWN, GameConfig.defaultAnimDuration);

  const handleKeyDown = useCallback(
    (event: { key: string }) => {
      if (isKeyDown || isNewGameModalOpen) return;

      isKeyDown = true;

      switch (event.key) {
        case 'ArrowLeft':
          handleSwipeLeft();
          break;
        case 'ArrowRight':
          handleSwipeRight();
          break;
        case 'ArrowUp':
          handleSwipeUp();
          break;
        case 'ArrowDown':
          handleSwipeDown();
          break;
      }
    },
    [gridDatas]
  );

  const handleKeyUp = () => {
    isKeyDown = false;
  };

  const handleResize = () => setupGameOverHeightContainer();

  const initSetup = () => {
    isDoneInitSetup = true;

    const grids = document.getElementById('grid') as unknown as HTMLElement;
    const main = (mainRef.current as unknown as HTMLElement).getBoundingClientRect();

    const tempGridDatas = deepCopy(gridDatas);

    let x: number = 0;
    let y: number = 0;
    grids.childNodes.forEach(element => {
      const el = (element as HTMLElement).getBoundingClientRect();

      if (x === 0) {
        tempGridDatas[y] = [];
      }

      tempGridDatas[y].push({
        value: 0,
        indexRow: x,
        indexColumn: y,
        posX: el.left - main.left,
        posY: el.top - main.top,
        targetX: 0,
        targetY: 0,
        moveDuration: GameConfig.defaultAnimDuration
      });

      x += 1;
      if (x >= GameConfig.gridColumns) {
        x = 0;
        y += 1;
      }
    });

    showNewBox(tempGridDatas, false);
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown, false);
    document.addEventListener('keyup', handleKeyUp, false);

    return () => {
      document.removeEventListener('keydown', handleKeyDown, false);
      document.removeEventListener('keydown', handleKeyUp, false);
    };
  }, [handleKeyDown]);

  useEffect(() => {
    window.addEventListener('resize', handleResize, false);

    return () => {
      window.removeEventListener('resize', handleResize, false);
    };
  }, [handleResize]);

  useEffect(() => {
    setupGameOverHeightContainer();
  }, []);

  useEffect(() => {
    if (gameOverHeight === '' || isDoneInitSetup) return;

    initSetup();
  }, [gameOverHeight]);

  useEffect(() => {
    if (gameOverHeight === '' || gridDatas.length === 0) return;

    const grids = document.getElementById('grid') as unknown as HTMLElement;
    const main = (mainRef.current as unknown as HTMLElement).getBoundingClientRect();

    const tempGridDatas = deepCopy(gridDatas);

    let x = 0;
    let y = 0;
    grids.childNodes.forEach(element => {
      const el = (element as HTMLElement).getBoundingClientRect();
      const grid = tempGridDatas[y][x];
      grid.posX = el.left - main.left;
      grid.posY = el.top - main.top;
      grid.state = MovingBoxState.NONE;

      x += 1;
      if (x >= GameConfig.gridColumns) {
        x = 0;
        y += 1;
      }
    });

    setGridDatas(tempGridDatas);
    setBehindMergingGridDatas([]);
  }, [gameOverHeight]);

  return (
    <>
      <header className="flex items-center">
        <Typography.Title className="!text-[#E9EAEB] !mb-0 [@media(max-width:376px)]:!text-3xl [@media(min-height:1000px)]:!text-6xl">
          2048
        </Typography.Title>
        <div className="flex grow-1 gap-3 justify-end items-center">
          <ScoreInfo score={score.toString()} />
          <ScoreInfo label="Best" score={bestScore.toString()} />
        </div>
      </header>
      <main
        ref={mainRef}
        className={classNames(
          'flex flex-col grow-1 items-center w-fit !m-auto relative',
          gameOverHeight === '' ? 'opacity-0' : 'opacity-100'
        )}
      >
        <div style={{ height: gameOverHeight }} className="w-full flex items-center justify-center">
          <GameOver score={score} totalMoves={totalMoves} isShow={isGameOver} />
        </div>
        <div ref={gridContainerRef} className="flex flex-col justify-center">
          <Grid xSize={GameConfig.gridColumns} ySize={GameConfig.gridRows} />
          <MovingBoxes boxDatas={gridDatas} moveDuration={GameConfig.defaultAnimDuration} />
          <OtherBoxes boxDatas={behindMergingGridDatas} />
          <NewGameButton className="mt-5" onClick={handleClickNewGameButton} />
        </div>
      </main>
      <NewGameModal
        isOpen={isNewGameModalOpen}
        onClickOk={handleClickOkNewGameModal}
        onClickCancel={handleClickCancelNewGameModal}
      />
    </>
  );
}

export default App;
