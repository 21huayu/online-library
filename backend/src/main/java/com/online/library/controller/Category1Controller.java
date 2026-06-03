package com.online.library.controller;

import com.online.library.entity.Category1;
import com.online.library.mapper.Category1Mapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/category1")
public class Category1Controller {
    @Autowired
    private Category1Mapper category1Mapper;

    @GetMapping("/{id}")
    public Category1 getById(@PathVariable Long id) {
        return category1Mapper.selectById(id);
    }

    @GetMapping("/all")
    public List<Category1> getAll() {
        return category1Mapper.selectAll();
    }

    @PostMapping
    public int add(@RequestBody Category1 category1) {
        return category1Mapper.insertCategory1(category1);
    }

    @PutMapping
    public int update(@RequestBody Category1 category1) {
        return category1Mapper.updateCategory1(category1);
    }

    @DeleteMapping("/{id}")
    public int delete(@PathVariable Long id) {
        return category1Mapper.deleteCategory1(id);
    }
}