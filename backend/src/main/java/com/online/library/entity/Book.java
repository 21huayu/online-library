package com.online.library.entity;

import lombok.Data;
import java.math.BigDecimal;
import java.util.Date;

@Data
public class Book {
    private Long id;
    private Date ts;
    private String title;
    private BigDecimal pingfen;
    private Integer pingjiaRenshu;
    private String chuban;
    private String neirongJianjie;
    private String zuozheJianjie;
    private String zuozhe;
    private String chubanshe;
    private String chubannian;
    private Integer yeshu;
    private String dingjia;
    private String isbn;
    private BigDecimal wuxingPingjia;
    private BigDecimal sixingPingjia;
    private BigDecimal sanxingPingjia;
    private BigDecimal erxingPingjia;
    private BigDecimal yixingPingjia;
}