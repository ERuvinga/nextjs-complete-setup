// Custom Dialog Component
import { JSX } from 'react';

// Components Elements
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface AccordionDatasType {
  HeadearComponent: JSX.Element;
  BodyComponent: JSX.Element;
  _indexID?: string;
  withClosedBtn: boolean;
  disableAutoCloseOverlay: boolean;
  customBg?: string;
}
const CustomDialog = (datas: AccordionDatasType) => {
  return (
    <Dialog modal={false}>
      <DialogTrigger className='w-full '>
        {datas.HeadearComponent}
      </DialogTrigger>
      <DialogContent
        withCloseBtn={datas.withClosedBtn}
        disableOutsideClick={datas.disableAutoCloseOverlay}
        className={`${
          datas?.customBg
            ? datas?.customBg
            : 'bg-white dark:bg-brand-neutral-900'
        } flex flex-col gap-2 rounded-[8px] overflow-y-auto p-5 w-fit min-w-full md:min-w-[450px]`}
      >
        <DialogDescription />
        <DialogTitle />
        {datas.BodyComponent}
      </DialogContent>
    </Dialog>
  );
};

export default CustomDialog;
