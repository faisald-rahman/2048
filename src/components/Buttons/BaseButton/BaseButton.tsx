import { Button } from 'antd';
import classNames from 'classnames';

interface BaseButtonProps {
  children: string | JSX.Element | JSX.Element[];
  className?: string;
  type?: 'primary' | 'secondary';
  onClick?: () => void;
}

const BaseButton = ({ children, className, type = 'primary', onClick = () => {} }: BaseButtonProps) => {
  return (
    <Button
      className={classNames(
        type === 'primary'
          ? '!bg-[#F96160] !shadow-[0px_5px_0px_0px_#A13F3C]'
          : '!bg-[#34364a] !shadow-[0px_5px_0px_0px_#232431]',
        'w-full  !border-none !rounded-lg !p-[10px_8px] !font-medium !text-3xl !box-border !outline-none !h-auto',
        className
      )}
      type="primary"
      onClick={onClick}
    >
      {children}
    </Button>
  );
};

export default BaseButton;
