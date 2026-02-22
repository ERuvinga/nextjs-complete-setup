/* eslint-disable @typescript-eslint/no-explicit-any*/
// Hooks manager a Array datas
// create class to get and set value

interface TransposeNewTableDatatype {
  label: string;
  value: string;
}
export interface LanguageOrCategoryCourseDatasType {
  id: string;
  created_at: string;
  updated_at: string;
  designation: string;
  description: string;
}

class ArrayClass {
  private ManipulatedArray = [] as any[];
  // initiale Class Attributs
  constructor(ArryDatas: any[]) {
    this.ManipulatedArray = ArryDatas;
  }

  //publics Methodes
  public getElement = (index: number) => {
    return this.ManipulatedArray[index]; // get element in Arry
  };

  //publics Methodes
  public transposeTable = (
    TableDatas: [],
    KeysOfNewTable: TransposeNewTableDatatype
  ) => {
    const NewTable: TransposeNewTableDatatype[] = [];

    TableDatas.map((item) => {
      NewTable.push({
        label: item[KeysOfNewTable.label],
        value: item[KeysOfNewTable.value],
      });
    });
    return NewTable; // traspose New Table to {label:string, value:string }[] type data
  };

  public setRemoveElement = (index: number) => {
    // remove a part in Array
    const leftArray = this.ManipulatedArray.slice(0, index); // from the first element to index element witout the latter
    const RightArray = this.ManipulatedArray.slice(index + 1); // from the indexElement without the latter to end of array

    // concanted Array datas
    RightArray.forEach((item) => {
      leftArray.push(item);
    });
    return leftArray; // return new Array with element deleted
  };

  public ArrayHaveDatas() {
    return this.ManipulatedArray.length > 0;
  }
}

const useArray = (myArray: any) => {
  return new ArrayClass(myArray);
};

export default useArray;
