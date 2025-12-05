/// <reference lib="webworker" />

function toWebWorker(): number {
  return Math.random() * 10000000000000000;
}

addEventListener('message', ({ data }) => {
  const response = { result: toWebWorker() };
  postMessage(response);
});
