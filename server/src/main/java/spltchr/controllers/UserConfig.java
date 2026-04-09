package spltchr.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.JdbcUserDetailsManager;

import javax.sql.DataSource;

@Configuration
public class UserConfig {

    @Autowired
    DataSource dataSource;

    @Bean
    public UserDetailsService userDetailsService(){
        String userByMailQuery = "select u_id, mail from spltchr_user where mail = ?";
        String authsByUserQuery = "select u_id, mail, authority from spltchr_authorities where mail = ?";

        JdbcUserDetailsManager users = new JdbcUserDetailsManager(dataSource);

        users.setUsersByUsernameQuery(userByMailQuery);
        users.setAuthoritiesByUsernameQuery(authsByUserQuery);

        return users;
    }
}