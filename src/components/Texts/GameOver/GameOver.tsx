import { Typography } from 'antd';
import classNames from 'classnames';

interface GameOverProps {
  className?: string;
  score?: number;
  totalMoves?: number;
  isShow?: boolean;
}

const GameOver = ({ className = '', score = 0, totalMoves = 0, isShow = false }: GameOverProps) => {
  return (
    <div
      className={classNames(
        `flex flex-col transition-opacity duration-200`,
        isShow ? 'opacity-100' : 'opacity-0',
        className
      )}
    >
      <Typography.Text className="!text-[#E9EAEB] text-center font-bold !text-3xl mb-2 [@media(min-height:1000px)]:!text-5xl [@media(max-height:608px)]:!text-[16px] [@media(max-height:608px)]:!mb-0">
        Game Over
      </Typography.Text>
      <Typography.Text className="!text-[#D5D7DA] text-center [@media(min-height:1000px)]:!text-2xl [@media(max-height:608px)]:!text-[12px]">{`${score} points scored in ${totalMoves} moves.`}</Typography.Text>
    </div>
  );
};

export default GameOver;
