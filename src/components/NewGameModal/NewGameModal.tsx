import BaseButton from '@components/Buttons/BaseButton';
import { Modal, Typography } from 'antd';

interface NewGameModalProps {
  isOpen?: boolean;
  onClickOk?: () => void;
  onClickCancel?: () => void;
}

const NewGameModal = ({ isOpen = false, onClickOk = () => {}, onClickCancel = () => {} }: NewGameModalProps) => {
  return (
    <Modal
      className="[&>div>div]:!bg-[#252635] [&>div>div]:!p-[40px] !w-[420px] [@media(max-width:450px)]:!w-[80%] [@media(max-width:450px)]:[&>div>div]:!p-[20px] [@media(min-height:1200px)]:!w-[500px]"
      open={isOpen}
      centered
      closeIcon={null}
      footer={null}
    >
      <Typography.Title className="text-center !text-[#cdcfdb] [@media(max-width:450px)]:!text-4xl [@media(min-height:1200px)]:!text-6xl">
        New Game
      </Typography.Title>
      <Typography.Paragraph className="text-center !mb-10 !text-white [@media(min-height:1200px)]:!text-2xl [@media(min-height:1200px)]:!mb-20">
        Are you sure you want to start a new game? All progress will be lost.
      </Typography.Paragraph>
      <BaseButton
        className="!text-xl !mb-5 [@media(max-width:450px)]:!text-sm [@media(min-height:1200px)]:!text-2xl"
        onClick={onClickOk}
      >
        Start New Game
      </BaseButton>
      <BaseButton
        className="!text-xl [@media(max-width:450px)]:!text-sm [@media(min-height:1200px)]:!text-2xl"
        type="secondary"
        onClick={onClickCancel}
      >
        Cancel
      </BaseButton>
    </Modal>
  );
};

export default NewGameModal;
