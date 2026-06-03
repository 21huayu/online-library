package com.online.library.mapper;

import com.online.library.entity.Subscription;
import org.apache.ibatis.annotations.Mapper;
import java.util.List;

@Mapper
public interface SubscriptionMapper {
    Subscription selectBySubId(Long subId);
    Subscription selectByReaderIdAndBookId(Long readerId, Long bookId);
    List<Subscription> selectByReaderId(Long readerId);
    List<Subscription> selectByBookId(Long bookId);
    int insertSubscription(Subscription subscription);
    int deleteBySubId(Long subId);
    int deleteByReaderIdAndBookId(Long readerId, Long bookId);
    int deleteByReaderId(Long readerId);
    int deleteByBookId(Long bookId);
}