import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Image Compressor, Resize to JPEG or WebP",
  metaDescription:
    "Resize an image and re-encode it as JPEG, WebP or PNG with an adjustable quality slider, right in your browser, and see the size reduction before download.",
  heading: "Shrink an image without a round trip to a server",
  intro:
    "This tool redraws an image onto a canvas at a smaller pixel size and re-encodes it in the format you choose, showing the before-and-after dimensions, file size and percentage reduction as you adjust the controls. It's the kind of thing you reach for before attaching a photo to an email or uploading it to a form with a size limit. Because the resize and re-encode both run in canvas APIs your browser already ships, the original file is never sent anywhere to be processed.",
  steps: [
    "Choose an image file to load it into the tool.",
    "Pick an output format: JPEG, WebP or PNG.",
    "For JPEG or WebP, drag the quality slider and watch the file size update live.",
    "Set a maximum dimension to scale the longest side down, or leave it at 'Original'.",
    "Download the compressed file once the size reduction and preview look right.",
  ],
  notes: [
    "PNG is lossless, so it has no quality slider; switching to PNG only reduces file size through the max-dimension resize, not through the quality control that JPEG and WebP expose.",
    "The max-dimension setting only ever scales an image down, never up, so choosing a cap larger than the original's dimensions leaves both its pixel size and its file size unchanged, whatever format or quality you pick.",
  ],
  faq: [
    {
      question: "Does the quality slider do anything when I choose PNG?",
      answer:
        "No, PNG is a lossless format so it has no quality parameter; the slider is hidden for PNG output and the only way to shrink a PNG here is by lowering its maximum dimension.",
    },
    {
      question: "Will this upscale a small image if I pick a larger max size?",
      answer:
        "No, the resize only scales an image down to fit the chosen maximum dimension; if the original is already smaller than that value, its pixel dimensions are left exactly as they are.",
    },
    {
      question: "Is my photo uploaded to a server to be compressed?",
      answer:
        "No, the file is decoded and redrawn on an HTML canvas element using your browser's own image codecs, so the original photo and the compressed output are both generated on your device.",
    },
    {
      question: "Should I pick JPEG or WebP for the smallest file size?",
      answer:
        "WebP generally produces a smaller file than JPEG at a comparable quality setting for photographic content, but JPEG remains the safer choice if the image needs to open in very old software.",
    },
  ],
  related: ["base64-image", "background-remover", "svg-placeholder", "qr-generator"],
});
