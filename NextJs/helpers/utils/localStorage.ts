import storageKeys from 'config/storageKeys';
import { encrypt, decrypt } from './encryption';
export const storeData = (key: string, data: any) => {
  try {
    localStorage.setItem(key, encrypt(data));
  } catch (err) {
    console.log('error in storing Data', err);
  }
};
export const getData = (key: string): any => {
  if (typeof window === 'undefined') return;
  try {
    let data = localStorage.getItem(key);
    if (!data) return null;
    return decrypt(data);
  } catch (err) {
    console.log('getData', err);
    return null;
  }
};
export const deleteData = (key: string) => {
  localStorage.removeItem(key);
};
export const clearStorage = () => {
  localStorage.removeItem(storageKeys.auth);
  localStorage.removeItem(storageKeys.chatUserId);
};
