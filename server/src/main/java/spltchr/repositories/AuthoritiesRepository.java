package spltchr.repositories;

import org.springframework.data.repository.CrudRepository;
import spltchr.models.Authorities;
import spltchr.models.AuthoritiesId;

public interface AuthoritiesRepository extends CrudRepository<Authorities, AuthoritiesId> {
}
