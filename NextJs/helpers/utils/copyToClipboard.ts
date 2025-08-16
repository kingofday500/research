const copyToClipboard = (text: string) => {
  if ('navigator' in window && window.navigator.clipboard) {
    window.navigator.clipboard.writeText(text);
  }
};

export default copyToClipboard;
