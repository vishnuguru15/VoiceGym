package com.voicegym.auth.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class RoleTestController {

    @GetMapping("/user/hello")
    public String userHello() {
        return "Hello USER ✅ (or ADMIN)";
    }

    @GetMapping("/admin/hello")
    public String adminHello() {
        return "Hello ADMIN ✅";
    }
}
