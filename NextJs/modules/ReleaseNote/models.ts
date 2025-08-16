export type DetailsType = {
  htmlContent: string;
  type: number;
};

export type ReleaseNoteList = {
  versionNumber: string;
  publishDateTime: string;
  details: DetailsType[];
};

type ReleaseNoteResponse = {
  total: number;
  data: ReleaseNoteList[];
};

export default ReleaseNoteResponse;
