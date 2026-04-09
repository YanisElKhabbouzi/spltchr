package spltchr.statics;

import java.net.URI;

import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.AwsCredentials;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;

public final class AWSUtils {
    private final String accessKey;
    private final String secretKey;
    private final URI s3_uri;
    private final Region s3_region;
    private final AwsCredentials credentials;
    private final String bucket;

    private static AWSUtils instance;

    public static AWSUtils getInstance(){
        if(AWSUtils.instance == null) {
            return new AWSUtils();
        }
        return AWSUtils.instance;
    }

    private AWSUtils(){
        this.accessKey = System.getenv("S3_ACCESS_KEY");
        this.secretKey = System.getenv("S3_SECRET_KEY");
        this.s3_uri = URI.create(System.getenv("S3_URI"));
        this.s3_region = Region.of(System.getenv("S3_REGION"));
        this.credentials = AwsBasicCredentials.create(accessKey, secretKey);
        this.bucket = System.getenv("S3_BUCKET");
    }

    public static S3Client builder() {
        AWSUtils instance = AWSUtils.getInstance();
        
        return S3Client.builder()
                .region(instance.s3_region)
                .credentialsProvider(StaticCredentialsProvider.create(instance.credentials))
                .endpointOverride(instance.s3_uri)
                .build();
    }

    public static String getBucket() {
        return AWSUtils.getInstance().bucket;
    }
}
