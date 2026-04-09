package spltchr.controllers;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import spltchr.statics.AWSUtils;
import spltchr.services.VideoService;

@RestController
@CrossOrigin
public class DownloadFileController {    

    @PostMapping("received-video")
    public void testVid(@RequestParam("videos") MultipartFile[] videos) throws Exception {
        S3Client s3Client = AWSUtils.builder();

        for (int i=0; i<4; i++){
            final MultipartFile video = videos[i];

            byte[] bytesCurrentVideo = video.getBytes(); //Transformation de la vidéo en tableau de Byte
            byte[] gifWatermark = VideoService.bufferedImageToByteArray(VideoService.loadImage("./images/logo_jaune.png"), "png"); //Transformation du watermark en tableau de Byte
            byte[] videoWithMark = VideoService.addWatermark(bytesCurrentVideo, gifWatermark); //Création de la vidéo avec le watermark

            s3Client.putObject(request -> request
                .bucket(AWSUtils.getBucket())
                .key(video.getOriginalFilename())
                .build(),
                RequestBody.fromBytes(videoWithMark));
        }

        s3Client.putObject(request -> request
                .bucket(AWSUtils.getBucket())
                .key(videos[4].getOriginalFilename())
                .build(),
                RequestBody.fromBytes(videos[4].getBytes()));
    }
}
