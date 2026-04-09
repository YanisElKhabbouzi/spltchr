package spltchr.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import spltchr.models.Authorities;
import spltchr.models.AuthoritiesId;
import spltchr.models.User;
import spltchr.repositories.UserRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.security.NoSuchAlgorithmException;
import java.util.List;


@Service
public class UserService {
    @Autowired
    UserRepository userRepository;
    private final BCryptPasswordEncoder encoder= new BCryptPasswordEncoder();

    public List<User> findAllUsers(){
        return (List<User>) userRepository.findAll();
    }

    public String createUser(String mail, String mdp) throws NoSuchAlgorithmException {
        System.out.println("CREATING USER");
        Authorities newAuth = new Authorities(new AuthoritiesId(mail, "ROLE_USER"));
        userRepository.save(new User(mail, encoder.encode(mdp)));
        return null;
    }

    public User findUserByMailAndPassword(String mail, String mdp)  {
        return userRepository.findUserByMailAndPassword(mail, mdp);
    }
}
