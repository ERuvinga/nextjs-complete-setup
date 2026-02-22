// Hooks manager a File datas
// create class to get and set value
interface videoDatasType {
  saveVideoDuration: (duration: number) => void;
}

class FileClass {
  private file: File = new File([''], 'cidlab.txt');
  // initiale Class Attributs
  // constructor(FileDatas: File) {
  //   this.file = FileDatas;
  // }
  public setFile = (FileDatas: File) => {
    this.file = FileDatas;
  };

  //publics Methodes
  public getFilename = () => {
    if (this.file.name.length < 15) {
      return this.file.name;
    } else {
      const nameSlice = this.file.name.slice(this.file.name.length - 14);
      return `...${nameSlice}`;
    }
  };

  public getUrlFile = () => {
    return window.URL.createObjectURL(this.file); // get the Blob file
  };

  public isVideo = () => {
    const videoExpression = /^video\//;
    return videoExpression.test(this.file.type); // check if file is Video
  };

  public isImage = () => {
    const imageExpression = /^image\//;
    return imageExpression.test(this.file.type); // check if file is image
  };

  public getVideosInformations = (videoDatas: videoDatasType) => {
    const video = document.createElement('video');
    video.preload = 'metadata';

    //get duration datas
    video.onloadedmetadata = () => {
      window.URL.revokeObjectURL(video.src);
      videoDatas.saveVideoDuration(video.duration);
    };

    video.src = URL.createObjectURL(this.file); // get the Blob file
  };

  public generateFromDatasFile = () => {
    const formData = new FormData();
    formData.append('file', this.file); // generate a file to uploaded
    return formData;
  };

  public getFileExtensionAndType = () => {
    const lengthOfSectionInNameOfFile = this.file.name.split('.').length;
    return {
      ext: this.file.name.split('.')[lengthOfSectionInNameOfFile - 1],
      type: this.isImage() ? 'images' : this.isVideo() ? 'video' : 'Undefined',
    }; // get the fileExtension
  };
}

const useFile = () => {
  return new FileClass();
};

export default useFile;
