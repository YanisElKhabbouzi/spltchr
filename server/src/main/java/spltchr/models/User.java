package spltchr.models;

import jakarta.persistence.*;

@Entity
@Table(name = "spltchr_user")
public class User {
    public Integer getuId() {
        return uId;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Integer uId;

    String mail;
    String password;

    @OneToMany
    @JoinColumn(name = "vId")
    Videos[] allVideos;



    public User(String mail, String password) {
        this.mail = mail;
        this.password = password;
        this.allVideos = null;
    }

    public User() {
        this.mail = null;
        this.password = null;
        this.allVideos = null;
    }

    public String getMail() {
        return mail;
    }

    public void setMail(String mail) {
        this.mail = mail;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
