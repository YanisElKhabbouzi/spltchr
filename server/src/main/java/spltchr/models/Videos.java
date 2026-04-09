package spltchr.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import org.hibernate.type.descriptor.java.ByteArrayJavaType;
import org.jspecify.annotations.NonNull;

@Entity
public class Videos {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Integer vId;
    @NonNull
    ByteArrayJavaType video1;
    @NonNull
    ByteArrayJavaType video2;
    @NonNull
    ByteArrayJavaType video3;
    @NonNull
    ByteArrayJavaType video4;

    ByteArrayJavaType sound;

    public Videos( ByteArrayJavaType video1, ByteArrayJavaType video2, ByteArrayJavaType video3, ByteArrayJavaType video4, ByteArrayJavaType sound) {
        this.video1 = video1;
        this.video2 = video2;
        this.video3 = video3;
        this.video4 = video4;
        this.sound = sound;
    }

    public Videos() {
        this.video1 = null;
        this.video2 = null;
        this.video3 = null;
        this.video4 = null;
        this.sound = null;
    }

    public ByteArrayJavaType getVideo1() {
        return video1;
    }

    public void setVideo1(ByteArrayJavaType video1) {
        this.video1 = video1;
    }

    public ByteArrayJavaType getVideo2() {
        return video2;
    }

    public void setVideo2(ByteArrayJavaType video2) {
        this.video2 = video2;
    }

    public ByteArrayJavaType getVideo3() {
        return video3;
    }

    public void setVideo3(ByteArrayJavaType video3) {
        this.video3 = video3;
    }

    public ByteArrayJavaType getVideo4() {
        return video4;
    }

    public void setVideo4(ByteArrayJavaType video4) {
        this.video4 = video4;
    }

    public ByteArrayJavaType getSound() {
        return sound;
    }

    public void setSound(ByteArrayJavaType sound) {
        this.sound = sound;
    }
}
