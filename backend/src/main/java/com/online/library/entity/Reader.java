package com.online.library.entity;
import lombok.Data;

@Data
public class Reader {
    private Long readerId;
    private String userName;
    private String passwordHash;
    private String email;
    private String phone;
    private String realName;
    private String registerDate;
    private String status;
    
}
