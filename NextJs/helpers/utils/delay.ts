const delay = async (millSeconds: number, response: any = true) => {
  return new Promise((res) => {
    setTimeout(() => {
      res(response);
    }, millSeconds);
  });
};
export default delay;
