package com.online.library.entity;

import lombok.Data;
import java.util.Date;

@Data
public class Category2 {
    private Long id;
    private String title;
    private Long category1Id;
    private Date ts;
}