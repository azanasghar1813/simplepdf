import { runPdfCompression, type CompressionLevel } from '../services/pdfCompressCore';

interface WorkerRequest {
  arrayBuffer: ArrayBuffer;
  fileName: string;
  level: CompressionLevel;
  grayscale: boolean;
}

const workerScope = self as unknown as {
  postMessage: (message: unknown, transfer?: Transferable[]) => void;
  onmessage: ((event: MessageEvent<WorkerRequest>) => void) | null;
};

workerScope.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { arrayBuffer, fileName, level, grayscale } = event.data;
  try {
    const result = await runPdfCompression({
      arrayBuffer,
      fileName,
      level,
      grayscale,
      onProgress: (progress) => {
        workerScope.postMessage({ type: 'progress', ...progress });
      },
    });
    const outputBuffer = result.bytes.buffer.slice(
      result.bytes.byteOffset,
      result.bytes.byteOffset + result.bytes.byteLength
    ) as ArrayBuffer;
    workerScope.postMessage(
      {
        type: 'done',
        buffer: outputBuffer,
        alreadyOptimized: result.alreadyOptimized,
      },
      [outputBuffer]
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to compress PDF.';
    workerScope.postMessage({ type: 'error', message });
  }
};
