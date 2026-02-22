//States in DashBoard
import { atom } from 'jotai';

//Types and Constants
//import { ChartTypeDatas } from '@/utils/constants/Types';
import { DatesFilterType } from '@/utils/constants';

//Date State Filter
export const DateFilterState = atom(DatesFilterType.TODAY);
export const diplayDateSelects = atom(false);
export const DaterangeSelected = atom({ start: '', end: '' });

// Graphic Display mod
//export const ChartMode = atom(ChartTypeDatas.BARE);
