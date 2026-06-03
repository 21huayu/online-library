package com.online.library.controller;

import com.online.library.entity.Subscription;
import com.online.library.mapper.SubscriptionMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subscriptions")
public class SubscriptionController {
    @Autowired
    private SubscriptionMapper subscriptionMapper;

    @GetMapping("/{subId}")
    public Subscription getBySubId(@PathVariable Long subId) {
        return subscriptionMapper.selectBySubId(subId);
    }

    @GetMapping("/reader/{readerId}")
    public List<Subscription> getByReaderId(@PathVariable Long readerId) {
        return subscriptionMapper.selectByReaderId(readerId);
    }

    @GetMapping("/book/{bookId}")
    public List<Subscription> getByBookId(@PathVariable Long bookId) {
        return subscriptionMapper.selectByBookId(bookId);
    }

    @GetMapping("/check")
    public Subscription checkSubscription(@RequestParam Long readerId, @RequestParam Long bookId) {
        return subscriptionMapper.selectByReaderIdAndBookId(readerId, bookId);
    }

    @PostMapping
    public int add(@RequestBody Subscription subscription) {
        return subscriptionMapper.insertSubscription(subscription);
    }

    @DeleteMapping("/{subId}")
    public int deleteBySubId(@PathVariable Long subId) {
        return subscriptionMapper.deleteBySubId(subId);
    }

    @DeleteMapping("/cancel")
    public int cancelSubscription(@RequestParam Long readerId, @RequestParam Long bookId) {
        return subscriptionMapper.deleteByReaderIdAndBookId(readerId, bookId);
    }
}