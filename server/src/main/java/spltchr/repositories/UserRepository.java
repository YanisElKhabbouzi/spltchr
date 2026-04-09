package spltchr.repositories;

import spltchr.models.User;
import org.springframework.data.repository.CrudRepository;

public interface UserRepository extends CrudRepository<User, Integer> {
    User findUserByMailAndPassword(String mail, String password);
}
