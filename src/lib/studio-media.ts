/* Work done on a chosen file in the owner's browser, before or after it uploads. */

/* Marks thumbnails made here, so replacing the video replaces them but never the owner's own. */
export const AUTO_COVER = "auto-cover";

const toJpeg = (canvas: HTMLCanvasElement) =>
  new Promise<File>((resolve, reject) =>
    canvas.toBlob(
      (blob) =>
        blob
          ? resolve(new File([blob], `${AUTO_COVER}.jpg`, { type: "image/jpeg" }))
          : reject(new Error("No picture")),
      "image/jpeg",
      0.85,
    ),
  );

/* A still from near the start of a video. */
export async function videoCover(file: File) {
  const video = document.createElement("video");
  const address = URL.createObjectURL(file);
  const until = (event: string) =>
    new Promise<void>((resolve, reject) => {
      video.addEventListener(event, () => resolve(), { once: true });
      video.addEventListener("error", () => reject(new Error("Unreadable video")), { once: true });
      setTimeout(() => reject(new Error("Video took too long")), 15000);
    });
  try {
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    const ready = until("loadeddata");
    video.src = address;
    video.load();
    await ready;
    const moved = until("seeked");
    video.currentTime = Number.isFinite(video.duration) ? Math.min(2, video.duration / 2) : 1;
    await moved;
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 1280 / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext("2d")!.drawImage(video, 0, 0, canvas.width, canvas.height);
    return await toJpeg(canvas);
  } finally {
    video.removeAttribute("src");
    video.load();
    URL.revokeObjectURL(address);
  }
}

/* The first page of a PDF as a picture, and how many pages it has. */
export async function pdfCover(file: File) {
  const [pdfjs, worker] = await Promise.all([
    import("pdfjs-dist"),
    import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  const task = pdfjs.getDocument({ data: await file.arrayBuffer() });
  try {
    const pdf = await task.promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 900 / page.getViewport({ scale: 1 }).height });
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    await page.render({ canvas, viewport }).promise;
    return { cover: await toJpeg(canvas), pages: pdf.numPages };
  } finally {
    await task.destroy();
  }
}

const RATE = 16000;
const SECONDS = 300;

/* The first five minutes of a video's sound as a small WAV; undefined when it is silent. */
export async function videoSound(file: Blob) {
  const decoder = new OfflineAudioContext(1, 1, RATE);
  const sound = await decoder.decodeAudioData(await file.arrayBuffer());
  const length = Math.min(sound.length, RATE * SECONDS);
  const tracks = Array.from({ length: sound.numberOfChannels }, (_, n) => sound.getChannelData(n));
  const view = new DataView(new ArrayBuffer(44 + length * 2));
  const word = (at: number, text: string) =>
    [...text].forEach((letter, n) => view.setUint8(at + n, letter.charCodeAt(0)));
  word(0, "RIFF");
  view.setUint32(4, 36 + length * 2, true);
  word(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, RATE, true);
  view.setUint32(28, RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  word(36, "data");
  view.setUint32(40, length * 2, true);
  let loudest = 0;
  for (let at = 0; at < length; at++) {
    const level = tracks.reduce((sum, track) => sum + (track[at] ?? 0), 0) / tracks.length;
    loudest = Math.max(loudest, Math.abs(level));
    view.setInt16(44 + at * 2, Math.max(-1, Math.min(1, level)) * 32767, true);
  }
  return loudest < 0.01 || length < RATE
    ? undefined
    : new Blob([view.buffer], { type: "audio/wav" });
}
