package com.online.library.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.online.library.dto.LoginRequest;
import com.online.library.dto.LoginResponse;
import com.online.library.entity.Reader;
import com.online.library.mapper.ReaderMapper;
import com.online.library.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reader")
public class ReaderControl {
    // 声明 Logger（使用类名作为 logger 名称）
    private static final Logger logger = LoggerFactory.getLogger(ReaderControl.class);
    @Autowired
    private ReaderMapper readerMapper;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @GetMapping("/getByUsername/{userName}")
    public Reader selectByUsername(@PathVariable String userName) {
        return readerMapper.selectByUsername(userName);
    }   

    @GetMapping("/getById/{id}")
    public Reader selectById(@PathVariable Long id) {
        return readerMapper.selectById(id);
    }

    @PostMapping("/register")
    public String register(@RequestBody Reader reader) {
        reader.setPasswordHash(passwordEncoder.encode(reader.getPasswordHash()));
        int result = readerMapper.insertReader(reader);
        if (result > 0) {
            return "注册成功";
        } else {
            return "注册失败";
        }
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        logger.info("用户 {} 尝试登录", request.getUsername()); 
        Reader reader = readerMapper.selectByUsername(request.getUsername());
        
        logger.info("用户名: " + request.getUsername());
        logger.info("密码: " + request.getPassword());
        
        if (reader == null) {
            throw new RuntimeException("用户不存在");
        }
        
        if (!passwordEncoder.matches(request.getPassword(), reader.getPasswordHash())) {
            throw new RuntimeException("密码错误");
        }
        
        String token = jwtUtil.generateToken(reader.getUserName());
        logger.info("登录成功，用户 {} 获得 token: {}", reader.getUserName(), token);
        return new LoginResponse(token, "Bearer", reader.getReaderId(), reader.getUserName());
    }
}