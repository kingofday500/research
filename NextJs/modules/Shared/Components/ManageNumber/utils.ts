export const getNumberColorClass = (value: number | null| undefined, redGreenColor: boolean = false): string=> {
  if (!redGreenColor || value == undefined) {
    return '';
  }
  if (value > 0) {
    return 'green';
  } else if (value < 0) {
    return 'red';
  } else {
    return '';
  }
};