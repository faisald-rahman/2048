import { Typography } from 'antd';
import classNames from 'classnames';

interface ScoreInfoProps {
  className?: string;
  label?: string;
  score?: string;
}

const ScoreInfo = ({ className = '', label = 'Score', score = '3789' }: ScoreInfoProps) => {
  return (
    <div
      className={classNames(
        'min-w-[100px] flex flex-col bg-[#252635] p-3 box-border rounded-xl [@media(max-width:376px)]:p-2 [@media(max-width:376px)]:min-w-[80px] [@media(min-height:1000px)]:min-w-[130px]',
        className
      )}
    >
      <Typography.Text className="!text-[#E9EAEB] !text-sm [@media(max-width:376px)]:!text-xs [@media(min-height:1000px)]:!text-lg">
        {label}
      </Typography.Text>
      <Typography.Text className="!text-[#E9EAEB] !text-lg !font-bold [@media(max-width:376px)]:!text-sm [@media(min-height:1000px)]:!text-3xl">
        {score}
      </Typography.Text>
    </div>
  );
};

export default ScoreInfo;
