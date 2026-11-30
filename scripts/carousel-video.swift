// Turns a folder of PNG frames into an H.264 MP4 with the Mac's built-in
// video encoder. Used by scripts/carousel-export.mjs when ffmpeg is not
// installed. Usage: encode <frames-folder> <frames-per-second> <output.mp4>
import AVFoundation
import CoreGraphics
import Foundation
import ImageIO

func fail(_ message: String) -> Never {
  FileHandle.standardError.write((message + "\n").data(using: .utf8)!)
  exit(1)
}

let arguments = CommandLine.arguments
guard arguments.count == 4, let fps = Int32(arguments[2]), fps > 0 else {
  fail("usage: encode <frames-folder> <frames-per-second> <output.mp4>")
}
let folder = URL(fileURLWithPath: arguments[1])
let output = URL(fileURLWithPath: arguments[3])

func load(_ url: URL) -> CGImage {
  guard let source = CGImageSourceCreateWithURL(url as CFURL, nil),
    let image = CGImageSourceCreateImageAtIndex(source, 0, nil)
  else { fail("Could not read \(url.lastPathComponent)") }
  return image
}

let frames = ((try? FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: nil)) ?? [])
  .filter { $0.pathExtension == "png" }
  .sorted { $0.lastPathComponent < $1.lastPathComponent }
guard let firstFrame = frames.first else { fail("No PNG frames in \(folder.path)") }
let first = load(firstFrame)
let width = first.width
let height = first.height

try? FileManager.default.removeItem(at: output)
guard let writer = try? AVAssetWriter(outputURL: output, fileType: .mp4) else { fail("Could not create \(output.path)") }

let input = AVAssetWriterInput(
  mediaType: .video,
  outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: width,
    AVVideoHeightKey: height,
    AVVideoCompressionPropertiesKey: [
      AVVideoAverageBitRateKey: 9_000_000,
      AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
      AVVideoExpectedSourceFrameRateKey: fps,
      AVVideoMaxKeyFrameIntervalKey: fps,
    ] as [String: Any],
    AVVideoColorPropertiesKey: [
      AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2,
      AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2,
      AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2,
    ],
  ])
input.expectsMediaDataInRealTime = false
let adaptor = AVAssetWriterInputPixelBufferAdaptor(
  assetWriterInput: input,
  sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: width,
    kCVPixelBufferHeightKey as String: height,
  ])
writer.add(input)
writer.shouldOptimizeForNetworkUse = true
guard writer.startWriting() else { fail("Encoder did not start: \(writer.error?.localizedDescription ?? "unknown error")") }
writer.startSession(atSourceTime: .zero)

let colours = CGColorSpace(name: CGColorSpace.sRGB)!
for (index, url) in frames.enumerated() {
  let image = index == 0 ? first : load(url)
  while !input.isReadyForMoreMediaData { usleep(2000) }
  var made: CVPixelBuffer?
  guard let pool = adaptor.pixelBufferPool else { fail("No pixel buffer pool") }
  CVPixelBufferPoolCreatePixelBuffer(nil, pool, &made)
  guard let buffer = made else { fail("Could not allocate a frame") }
  CVPixelBufferLockBaseAddress(buffer, [])
  guard
    let context = CGContext(
      data: CVPixelBufferGetBaseAddress(buffer),
      width: width,
      height: height,
      bitsPerComponent: 8,
      bytesPerRow: CVPixelBufferGetBytesPerRow(buffer),
      space: colours,
      bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)
  else { fail("Could not draw a frame") }
  context.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))
  CVPixelBufferUnlockBaseAddress(buffer, [])
  if !adaptor.append(buffer, withPresentationTime: CMTime(value: CMTimeValue(index), timescale: fps)) {
    fail("Frame \(index + 1) was rejected: \(writer.error?.localizedDescription ?? "unknown error")")
  }
}

input.markAsFinished()
writer.endSession(atSourceTime: CMTime(value: CMTimeValue(frames.count), timescale: fps))
let done = DispatchSemaphore(value: 0)
writer.finishWriting { done.signal() }
done.wait()
guard writer.status == .completed else { fail("Encoding failed: \(writer.error?.localizedDescription ?? "unknown error")") }
print("\(frames.count) frames, \(width)x\(height), \(fps) fps")
