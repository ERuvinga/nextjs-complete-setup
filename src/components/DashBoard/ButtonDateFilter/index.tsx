// Component displaying Filter data

//Atoms and State
import { DateFilterState, diplayDateSelects } from '@/states/DashBoard';
import { DatesFilterType } from '@/utils/constants';
import { useAtom, useSetAtom } from 'jotai';

interface buttonDatasType {
  label: string;
  _idKey: DatesFilterType;
}
const ButtonDateFilter = (datas: buttonDatasType) => {
  // states
  const [FilterSelected, setFilterSelected] = useAtom(DateFilterState);
  const isSelected = FilterSelected == datas._idKey;
  const setDisplayDatesViews = useSetAtom(diplayDateSelects);

  return (
    <button
      onClick={() => {
        setFilterSelected(datas._idKey);
        setDisplayDatesViews(false);
      }}
      className={`min-w-fit text-[10px] font-PopLight px-2 py-[5px] rounded-[5px] ${
        isSelected
          ? 'text-brand-neutral-800 dark:text-brand-accent-50 border border-brand-accent-100 dark:border-brand-accent-700 bg-brand-accent-100 dark:bg-brand-accent-700'
          : 'text-brand-neutral-800 dark:text-brand-neutral-50  border border-brand-neutral-300 dark:border-brand-neutral-600 bg-transparent '
      }`}
    >
      {datas.label}
    </button>
  );
};

export default ButtonDateFilter;
