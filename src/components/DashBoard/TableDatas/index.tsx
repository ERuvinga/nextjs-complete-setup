// components/tab
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  TableHeader,
} from '@/components/ui/table';

import Image from 'next/image';
import IconeComponent from '@/components/Icons';
import useDate from '@/hooks/useDate';

// Icons
import { RiArrowDropDownLine } from 'react-icons/ri';
import { PiUserThin } from 'react-icons/pi';

//Types
import { ActivityLog } from '@/utils/customsTypes/Logs/logs.type';

interface TableDatas {
  datas: ActivityLog[];
}

//
// Table Headers
//
const TableHeadOfActivities = ['Agent', 'Shop', 'Type', 'Description', 'Date'];

//
// Badge for severity
//
const decodeSeverity = (severity: string) => {
  const color =
    severity === 'warning'
      ? 'bg-brand-warning-500/15 text-brand-warning-600'
      : severity === 'error'
      ? 'bg-brand-error-500/15 text-brand-error--500'
      : 'bg-brand-info-500/15 text-brand-info-500';

  return (
    <div
      className={`flex items-center justify-center w-fit px-2 py-[3px] rounded-[15px] ${color}`}
    >
      <span className='font-sansSemi text-[11px]'>{severity}</span>
    </div>
  );
};

const imagesTab = [
  '/avatars/1.jpg',
  '/avatars/2.jpg',
  '/avatars/3.jpg',
  '/avatars/4.png',
  '/avatars/4.png',
  '/avatars/4.png',
  '/avatars/4.png',
  '/avatars/4.png',
  '/avatars/4.png',
];

//
// Row Component
//
const ActivityRow = ({ item, index }: { item: ActivityLog; index: number }) => {
  return (
    <>
      {/* AGENT */}
      <TableCell>
        <div className='flex items-center gap-2'>
          {item.agent.avatar ? (
            <Image
              src={item.agent.avatar ? imagesTab[index] : imagesTab[index]}
              width={40}
              height={40}
              alt='agent avatar'
              className='w-10 h-10 rounded-full object-cover'
            />
          ) : (
            <div className='bg-brand-neutral-100/50 rounded-full w-10 h-10 flex items-center justify-center'>
              <IconeComponent
                icone={<PiUserThin />}
                color='text-Brand-neutral-400'
                size='14'
              />
            </div>
          )}

          <span className='font-PopRegular text-[12px]'>{item.agent.name}</span>
        </div>
      </TableCell>

      {/* TYPE */}
      <TableCell className='min-w-fit'>
        {decodeSeverity(item.severity)}
      </TableCell>
      {/* SHOP */}
      <TableCell>
        <div className='flex items-center gap-2'>
          <Image
            src={
              item?.agent?.avatar
                ? '/images/florencia-viadana-2KOib8ciAng-unsplash.jpg'
                : '/images/florencia-viadana-2KOib8ciAng-unsplash.jpg'
            }
            width={40}
            height={40}
            alt='Agent avatar'
            className='w-10 h-10 rounded-[10px] object-cover'
          />
          <span className='font-sansSemi text-[12px]'>{item.shop.name}</span>
        </div>
      </TableCell>
      {/* DESCRIPTION */}
      <TableCell className='max-w-[250px]'>
        <p className='text-Brand-neutral-700 dark:text-Brand-neutral-100 text-[11px] line-clamp-1'>
          {item.description}
        </p>
      </TableCell>

      {/* DATE */}
      <TableCell>
        <span className='text-Brand-neutral-400 text-[11px]'>
          {useDate(`${new Date()}`).getFormateAllDate()}
        </span>
      </TableCell>
    </>
  );
};

//
// MAIN COMPONENT
//
const ActivitiesTab = ({ datas }: TableDatas) => {
  return (
    <div className='overflow-x-hidden h-fit'>
      {datas.length > 0 ? (
        <Table className='w-full min-w-[680px]'>
          <TableHeader>
            <TableRow className='hover:bg-transparent border-none'>
              {TableHeadOfActivities.map((label, index) => (
                <TableHead key={index}>
                  <button className='flex items-center gap-1'>
                    <span className='text-brand-neutral-400 text-[12px]'>
                      {label}
                    </span>
                    <RiArrowDropDownLine
                      size={14}
                      className='text-brand-neutral-400'
                    />
                  </button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {datas.map((item, index) => (
              <TableRow
                key={index}
                className='hover:bg-inherit hover:cursor-pointer odd:bg-brand-accent-300/10 dark:odd:bg-brand-accent-200/10 border-none'
              >
                <ActivityRow item={item} index={index} />
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <span className='w-full font-PopRegular text-[12px] text-Brand-neutral-400 flex items-center justify-center py-3'>
          Aucune activité trouvée
        </span>
      )}
    </div>
  );
};

export default ActivitiesTab;
