import classNames from 'classnames';
import BaseButton from '../BaseButton';

interface NewGameButtonProps {
  className?: string;
  onClick: () => void;
}

const NewGameButton = ({ className, onClick }: NewGameButtonProps) => {
  return (
    <BaseButton
      className={classNames(
        'text-3xl [@media(min-height:1200px)]:[&>span]:text-5xl [@media(min-height:1200px)]:[&>span]:p-3 [@media(max-height:710px)]:[&>span]:text-xl [@media(max-height:710px)]:!p-[8px_6px]',
        className
      )}
      onClick={onClick}
    >
      New Game
    </BaseButton>
  );
};

export default NewGameButton;
