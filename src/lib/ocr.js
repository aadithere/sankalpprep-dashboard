// Read text from a photo or scan of a handwritten / printed answer.
// Uses Tesseract.js (runs in the browser, no API key needed).
// The engine files load from the Tesseract CDN on first use.

let workerPromise = null;

async function getWorker() {
  if (workerPromise) return workerPromise;
  workerPromise = (async () => {
    const { createWorker } = await import('tesseract.js');
    return createWorker('eng', 1);
  })().catch(err => {
    workerPromise = null;
    throw err;
  });
  return workerPromise;
}

export async function scanAnswerImage(file, onProgress) {
  if (!file) throw new Error('Choose an image first.');
  if (!/^image\//.test(file.type || '')) throw new Error('This file is not an image. Choose a photo or scan.');
  onProgress?.(5);
  const worker = await getWorker();
  try {
    const result = await worker.recognize(file);
    onProgress?.(100);
    return String(result?.data?.text || '')
      .replace(/\r/g, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  } finally {
    // Keep the worker alive for the next question, but clear it if it broke.
    if (workerPromise && worker) {
      workerPromise.then(w => {
        if (w !== worker) return;
      });
    }
  }
}

export async function closeOcr() {
  if (!workerPromise) return;
  try {
    const worker = await workerPromise;
    await worker.terminate();
  } catch {
    /* ignore */
  }
  workerPromise = null;
}
