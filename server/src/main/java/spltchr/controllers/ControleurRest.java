package spltchr.controllers;

import spltchr.models.User;
import spltchr.services.UserService;
import spltchr.statics.AWSUtils;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.*;

import java.util.List;

@RestController
@CrossOrigin
public class ControleurRest {

    @Autowired
    UserService userService;
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.findAllUsers();
    }

    @GetMapping("/videos")
    public String getAllVideosFromMINIO(){
        S3Client s3Client = AWSUtils.builder();

        ListObjectsV2Request listObjectsV2Request = ListObjectsV2Request.builder()
                .bucket(AWSUtils.getBucket())
                .build();
        ListObjectsV2Response listObjectsV2Response = s3Client.listObjectsV2(listObjectsV2Request);

        List<S3Object> contents = listObjectsV2Response.contents();

        return contents.toString();
    }

}
