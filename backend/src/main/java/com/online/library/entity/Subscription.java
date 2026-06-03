package com.online.library.entity;

import lombok.Data;
import java.util.Date;

@Data
public class Subscription {
    private Long subId;
    private Long readerId;
    private Long bookId;
    private Date subscribeTime;
}