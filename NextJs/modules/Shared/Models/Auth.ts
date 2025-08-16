export type Auth = {
  firstName: string;
  lastName: string;
  loading?:boolean;
};
export type AuthModal = {
  isOpen: boolean;
  onConfirm?: () => void;
  onClose?: () => void;
};
type TLastReleaseNoteDetails = {
  type: number;
  htmlContent: string;
};
export type TLastReleaseNoteSeen = {
  versionNumber: string;
  publishDateTime: string;
  details: TLastReleaseNoteDetails[];
};
export type TUserInfoResponse = {
  firstName: string;
  lastName: string;
  lastReleaseNoteSeen?: TLastReleaseNoteSeen | null;
};
