import {
  calculateLifeToDate,
  checkExpireDate,
  checkIfToday,
  convertDateOnlyToFaDate,
  convertDateTimeToFaDate,
  convertFaDateToDateTime,
  convertFaDateToEnDate,
  convertFromUnixToDateTime,
  convertTimeToDate,
  convertToDateTime,
  getTimeFromDateTime,
  getTimeHM,
  isKabise,
  substractDate,
  toPersianDate
} from 'helpers/utils/date';

describe('date  Functions', () => {
  const testDate: string = '2025-03-02T12:30:00';
  const testDateString: string = '2025-03-02';
  const testUnix: number = 1609459200;
  const testFaDateStr: string = '1403/12/11';

  it('isKabise=> Should correctly check if a year is Kabise', () => {
    expect(isKabise(1255)).to.be.true;
    expect(isKabise(1245)).to.be.false;
  });

  it('toPersianDate=> Should format date to Persian', () => {
    const formattedDate = toPersianDate(testDate);
    expect(formattedDate).to.equal('۱۴۰۳/۱۲/۱۲');
  });

  it('convertFromUnixToDateTime=> Should convert Unix timestamp to DateTime correctly', () => {
    const convertedDate = convertFromUnixToDateTime(testUnix);
    expect(convertedDate).to.be.a('number');
    expect(convertedDate).to.be.greaterThan(0);
  });

  it('convertToDateTime=> Should convert date string to DateTime', () => {
    const dateTime = convertToDateTime(testDate);
    expect(dateTime).to.be.an.instanceof(Date);
    expect(dateTime?.getFullYear()).to.equal(2025);
  });
  it('convertToDateTime=> should handle custom time if provided', () => {
    const dateString = '2025-03-03';
    const customTime = '08:15:00';
    const result = convertToDateTime(dateString, customTime);
    const expected = new Date('2025-03-03 08:15:00');

    expect(result?.toISOString()).to.equal(expected.toISOString());
  });
  it('convertDateTimeToFaDate=> Should correctly convert dateTime to persian date', () => {
    const testDateObj = new Date(testDate);
    const faDate = convertDateTimeToFaDate(testDateObj);
    expect(faDate).to.equal('1403/12/12');
  });

  it('convertDateOnlyToFaDate=> Should convert date string to Persian Date', () => {
    const persianDate = convertDateOnlyToFaDate(testDateString);
    expect(persianDate).to.equal('1403/12/12');
  });

  it('convertFaDateToEnDate=> Should convert Persian date to Gregorian date', () => {
    const gregorianDate = convertFaDateToEnDate(1403, 12, 11);
    expect(gregorianDate[0]).to.equal(2025);
  });

  it('Should convert Persian date to DateTime', () => {
    const dateTime = convertFaDateToDateTime(testFaDateStr);
    expect(dateTime).to.be.an.instanceof(Date);
    expect(dateTime?.getFullYear()).to.equal(2025);
  });

  it('substractDate=> Should subtract dates correctly', () => {
    const newDate = substractDate({
      offset: 1,
      type: 'month',
      startDate: new Date(testDate),
    });
    expect(newDate).to.be.an.instanceof(Date);
    expect(newDate.getMonth()).to.equal(1);
  });



  it('getTimeHM=> Should get time in HH:MM format', () => {
    const time = getTimeHM('12:30:00');
    expect(time).to.equal('12:30');
  });

  it('calculateLifeToDate=> Should calculate the time difference in years, months, or days', () => {
    const lifeSpan = calculateLifeToDate('2015-01-01');
    expect(lifeSpan).to.include('سال');
  });

  it('Should check if a date has expired', () => {
    const expireCheck = checkExpireDate(new Date(testDate), new Date());
    expect(expireCheck).to.be.false;
  });

  it('Should convert time to date correctly', () => {
    const time = '12:30:00|';
    const timeInDate = convertTimeToDate(time, new Date());
    expect(timeInDate).to.be.a('number');
  });

  it('Should extract time from DateTime', () => {
    const time = getTimeFromDateTime(testDate);
    expect(time).to.equal('۱۲:۳۰');
  });
});
describe('checkIfToday function', () => {
  it('should return "-" for null or undefined input', () => {
    expect(checkIfToday(null)).to.equal('-');
    expect(checkIfToday(undefined)).to.equal('-');
  });

  it('should return true when input date is today and returnByBoolean is true', () => {
    const today = new Date().toISOString().split('T')[0];
    expect(checkIfToday(today, { showExtraDate: true, returnByBoolean: true })).to.equal(true);
  });
  it('should return false when input date is not today and returnByBoolean is true', () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    expect(checkIfToday(yesterday, { showExtraDate: false, returnByBoolean: true })).to.equal(false);
  });

  it('should return formatted Persian date when showExtraDate is true', () => {
    const today = new Date().toISOString().split('T')[0];
    const result = checkIfToday(today, { showExtraDate: true });
    expect(result).to.contain('|');
  });
  it('should return a Persian formatted date if not today', () => {
    const someDate = '2024-01-01';
    const expectedPersianDate = '۱۱ دی ۱۴۰۲';

    const result = checkIfToday(someDate, {
      showExtraDate: true,
      formatOptions: { year: 'numeric', month: 'long', day: 'numeric' }
    });

    expect(result).to.contain(expectedPersianDate);
  });
});
