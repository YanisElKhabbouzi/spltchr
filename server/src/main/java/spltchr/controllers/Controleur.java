package spltchr.controllers;

import spltchr.models.User;
import spltchr.services.UserService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.security.NoSuchAlgorithmException;


@Controller
@CrossOrigin
class Controleur {
    @Autowired
    UserService userService;

    @RequestMapping("/hello")
    @ResponseBody
    public String hello() {
        return "Mon premier controleur";
    }

    @PostMapping("/user")
    public String createUser(@ModelAttribute User user) throws NoSuchAlgorithmException {
        System.out.println("info : " + user.getMail() + " " + user.getPassword());
        System.out.println(user);
        userService.createUser(user.getMail(), user.getPassword());
        return "redirect:hello";
    }

    @GetMapping("/")
    public String checkLogin(HttpServletRequest request) {
        System.out.println("TEST");
        Cookie[] cookies = request.getCookies();
        System.out.println(cookies);
        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if (cookie.getName().equals("spltchrLoginId")) {
                    System.out.println("ICI");
                    return cookie.getValue();
                }
            }
        }
        return "Vide";
    }

    @PostMapping("/login")
    public String findUser(HttpServletRequest request, HttpServletResponse response, @ModelAttribute User user) throws IOException {
        System.out.println("==========>" + user.getMail() + " " + user.getPassword());
        User tmp = userService.findUserByMailAndPassword(user.getMail(), user.getPassword());
        if (tmp != null) {
            Cookie loginCookie = new Cookie("spltchrLogin", "true");
            loginCookie.setMaxAge(60 * 60);
            loginCookie.setPath("/");

            Cookie IdCookie = new Cookie("spltchrLoginId", String.valueOf(tmp.getuId()));
            loginCookie.setMaxAge(60 * 60);
            loginCookie.setPath("/");

            response.addCookie(loginCookie);
            response.addCookie(IdCookie);

            return "redirect:http://spltchr.dev/";
        }else{
            return "redirect:http://spltchr.tv/";
        }
    }
}