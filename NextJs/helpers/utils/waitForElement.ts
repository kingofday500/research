export const waitForElement = (selector: string, timeout = 5000): Promise<HTMLElement> => {
    return new Promise((resolve, reject) => {
      const interval = 100; // How often to check for the element
      let elapsedTime = 0;
  
      const intervalId = setInterval(() => {
        const element = document.querySelector<HTMLElement>(selector);
        if (element) {
          clearInterval(intervalId);
          resolve(element);
        }
        elapsedTime += interval;
        if (elapsedTime >= timeout) {
          clearInterval(intervalId);
          reject(new Error(`Element with selector "${selector}" not found within ${timeout}ms`));
        }
      }, interval);
    });
  };
  