package spltchr.services;

import org.bytedeco.ffmpeg.global.avcodec;
import org.bytedeco.ffmpeg.global.avutil;
import org.bytedeco.javacv.FFmpegFrameGrabber;
import org.bytedeco.javacv.FFmpegFrameRecorder;
import org.bytedeco.javacv.Frame;
import org.bytedeco.javacv.Java2DFrameConverter;
import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.*;
import java.nio.file.Files;

public class VideoService {
    public static byte[] bufferedImageToByteArray(BufferedImage image, String formatName) throws IOException {
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        ImageIO.write(image, formatName, outputStream);
        byte[] byteArray = outputStream.toByteArray();
        outputStream.close();
        return byteArray;
    }

    public static BufferedImage loadImage(String imagePath) throws IOException {
        InputStream inputStream = VideoService.class.getClassLoader().getResourceAsStream(imagePath);

        if (inputStream == null) {
            throw new IOException("Fichier introuvable : " + imagePath);
        }

        BufferedImage image = ImageIO.read(inputStream);
        inputStream.close();

        return image;
    }

    public static byte[] removeAudio(byte[] videoBytes) throws Exception {
        InputStream inputStream = new ByteArrayInputStream(videoBytes);

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

        FFmpegFrameGrabber grabber = new FFmpegFrameGrabber(inputStream);
        grabber.start();

        FFmpegFrameRecorder recorder = new FFmpegFrameRecorder(
                outputStream,
                grabber.getImageWidth(),
                grabber.getImageHeight()
        );
        recorder.setVideoCodec(avcodec.AV_CODEC_ID_H264);
        recorder.setFormat("mp4");
        recorder.setPixelFormat(avutil.AV_PIX_FMT_YUV420P);
        recorder.setFrameRate(grabber.getFrameRate());
        recorder.setAudioChannels(0);

        recorder.start();

        Frame frame;
        while ((frame = grabber.grab()) != null) {
            if (frame.image != null) {
                recorder.record(frame);
            }
        }

        grabber.stop();
        recorder.stop();

        return outputStream.toByteArray();
    }

    public static byte[] addWatermark(byte[] videoBytes, byte[] watermarkImageBytes) throws Exception {
        // Créer un fichier temporaire pour la sortie
        File tempOutputFile = File.createTempFile("output", ".mp4");
        tempOutputFile.deleteOnExit();

        // Charger le watermark
        BufferedImage watermarkImage = ImageIO.read(new ByteArrayInputStream(watermarkImageBytes));
        Java2DFrameConverter converter = new Java2DFrameConverter();

        // Lire la vidéo d'entrée
        InputStream videoInputStream = new ByteArrayInputStream(videoBytes);
        FFmpegFrameGrabber grabber = new FFmpegFrameGrabber(videoInputStream);
        grabber.start();

        // Configurer l'enregistreur de sortie
        FFmpegFrameRecorder recorder = new FFmpegFrameRecorder(
                tempOutputFile.getAbsolutePath(),
                grabber.getImageWidth(),
                grabber.getImageHeight()
        );
        recorder.setVideoCodec(avcodec.AV_CODEC_ID_H264);
        recorder.setFormat("mp4");
        recorder.setPixelFormat(avutil.AV_PIX_FMT_YUV420P);
        recorder.setFrameRate(grabber.getFrameRate());
        recorder.setAudioChannels(0);

        recorder.start();

        // Traitement des frames
        Frame frame;
        while ((frame = grabber.grab()) != null) {
            if (frame.image != null) {
                BufferedImage image = converter.convert(frame);
                BufferedImage watermarkedImage = addWatermark(image, watermarkImage);
                Frame outputFrame = converter.convert(watermarkedImage);
                recorder.record(outputFrame);
            }
        }

        // Fermer les flux
        grabber.stop();
        recorder.stop();

        // Lire le fichier temporaire en byte[]
        return Files.readAllBytes(tempOutputFile.toPath());
    }

    private static BufferedImage addWatermark(BufferedImage image, BufferedImage watermarkImage) {
        // Redimensionner le watermark
        int newWatermarkWidth = image.getWidth() / 5; // Par exemple, 1/5 de la largeur de la vidéo
        int newWatermarkHeight = (watermarkImage.getHeight() * newWatermarkWidth) / watermarkImage.getWidth(); // Conserver les proportions
        Image scaledWatermark = watermarkImage.getScaledInstance(newWatermarkWidth, newWatermarkHeight, Image.SCALE_SMOOTH);

        // Créer une nouvelle image pour le watermark redimensionné
        BufferedImage scaledWatermarkImage = new BufferedImage(newWatermarkWidth, newWatermarkHeight, BufferedImage.TYPE_INT_ARGB);
        Graphics2D g2d = scaledWatermarkImage.createGraphics();
        g2d.drawImage(scaledWatermark, 0, 0, null);
        g2d.dispose();

        // Créer une nouvelle image pour éviter de modifier l'image d'origine
        BufferedImage combinedImage = new BufferedImage(
                image.getWidth(),
                image.getHeight(),
                BufferedImage.TYPE_3BYTE_BGR
        );

        // Dessiner l'image de base
        combinedImage.getGraphics().drawImage(image, 0, 0, null);

        // Calculer la position du watermark (bas à droite)
        int watermarkX = combinedImage.getWidth() - scaledWatermarkImage.getWidth() - 10;
        int watermarkY = combinedImage.getHeight() - scaledWatermarkImage.getHeight() - 10;

        // Dessiner le watermark sur l'image
        combinedImage.getGraphics().drawImage(scaledWatermarkImage, watermarkX, watermarkY, null);

        return combinedImage;
    }

}
