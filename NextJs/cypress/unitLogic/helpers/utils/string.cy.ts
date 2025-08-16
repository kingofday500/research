import {
  convertFaNumberToEng,
  convertToFaText,
  convertToPageUrl,
  formatNumber,
  manageNameFund,
  mergeClass,
  replacePlaceholders,
  shortText,
  thousondSeparator,
  toCamelCase,
} from 'helpers/utils/string';

describe('Utility Functions Tests', () => {
  it('toCamelCase=> should convert strings to camel case', () => {
    expect(toCamelCase('HelloWorld')).to.equal('helloWorld');
    expect(toCamelCase('Hello World')).to.equal('hello World');
  });

  it('shortText=> should shorten text and append when needed', () => {
    expect(shortText('Hello World', 5)).to.equal('Hello...');
    expect(shortText('Hello World', 20)).to.equal('Hello World');
    expect(shortText('Hello World', 5, '!!!')).to.equal('Hello!!!');
  });

  it('formatNumber=> should format numbers correctly', () => {
    // Testing different number formats
    expect(formatNumber(1000)).to.equal('1 Kریال');
    expect(formatNumber(-1000)).to.equal('-1 Kریال');
    expect(formatNumber(0)).to.equal('0');
  });

  it('thousondSeparator=> should add thousand separators correctly', () => {
    expect(thousondSeparator(1000)).to.equal('1,000');
    expect(thousondSeparator(1234567.89, { decimalLength: 2 })).to.equal(
      '1,234,567/89'
    );
    expect(thousondSeparator(-12345, { addPositiveSign: true })).to.equal(
      '-12,345'
    );
  });

  it('convertToPageUrl=> should convert underscores to hyphens and lowercase the URL', () => {
    expect(convertToPageUrl('Hello_World')).to.equal('hello-world');
    expect(convertToPageUrl('Some_URL')).to.equal('some-url');
  });

  it('mergeClass=> should merge multiple class names', () => {
    expect(
      mergeClass('class1', 'class2', undefined, [true, 'class3'])
    ).to.equal('class1 class2 class3');
    expect(mergeClass('class1', [false, 'class2'], 'class3')).to.equal(
      'class1 class3'
    );
  });

  it('convertFaNumberToEng=> should convert Farsi numbers to English numbers', () => {
    expect(convertFaNumberToEng('۱۲۳')).to.equal(123);
    expect(convertFaNumberToEng('۵۶۷۸')).to.equal(5678);
  });

  it('convertToFaText=> should convert English text to Farsi characters', () => {
    expect(convertToFaText('qwerty')).to.equal('ضصثقفغ');
    expect(convertToFaText('hello')).to.equal('اثممخ');
  });

  it('replacePlaceholders=> should replace placeholders with values', () => {
    const message = 'Hello {name}, your balance is {balance}';
    const values = { name: 'John', balance: 100 };

    expect(replacePlaceholders(message, values)).to.equal(
      'Hello John, your balance is 100'
    );
    expect(replacePlaceholders(message, { name: 'Alice' })).to.equal(
      'Hello Alice, your balance is {balance}'
    );
  });
});
describe('manageNameFund Function', () => {
  it('should return the symbol if fund is an ETF', () => {
    const fund = {
      isEtf: true,
      symbol: 'ETF001',
      name: 'name-1',
      nickName: 'nickName-1',
    };

    expect(manageNameFund(fund)).to.equal('ETF001');
  });

  it('should return the nickname if fund is not an ETF and has a nickname', () => {
    const fund = {
      isEtf: false,
      name: 'FundName',
      nickName: 'FundNick',
    };

    expect(manageNameFund(fund)).to.equal('FundNick');
  });

  it('should return the name if fund is not an ETF and has no nickname', () => {
    const fund = {
      isEtf: false,
      name: 'FundNameOnly',
    };

    expect(manageNameFund(fund)).to.equal('FundNameOnly');
  });

  it('should return "-" if fund is undefined', () => {
    expect(manageNameFund(undefined)).to.equal('-');
  });

  it('should return "-" if fund has no valid name, nickname, or symbol', () => {
    const fund = {
      isEtf: false,
    };

    expect(manageNameFund(fund)).to.equal('-');
  });
});
