package spltchr.models;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name="spltchr_authorities")
@Data
@NoArgsConstructor
public class Authorities {
    @EmbeddedId
    AuthoritiesId auth;

    public Authorities(AuthoritiesId auth) {
        this.auth = auth;
    }
}
