package com.online.library.controller;

import com.online.library.entity.Category2;
import com.online.library.mapper.Category2Mapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/category2")
public class Category2Controller {
    @Autowired
    private Category2Mapper category2Mapper;

    @GetMapping("/{id}")
    public Category2 getById(@PathVariable Long id) {
        return category2Mapper.selectById(id);
    }

    @GetMapping("/all")
    public List<Category2> getAll() {
        return category2Mapper.selectAll();
    }

    @GetMapping("/byCategory1/{category1Id}")
    public List<Category2> getByCategory1Id(@PathVariable Long category1Id) {
        return category2Mapper.selectByCategory1Id(category1Id);
    }

    @PostMapping
    public int add(@RequestBody Category2 category2) {
        return category2Mapper.insertCategory2(category2);
    }

    @PutMapping
    public int update(@RequestBody Category2 category2) {
        return category2Mapper.updateCategory2(category2);
    }

    @DeleteMapping("/{id}")
    public int delete(@PathVariable Long id) {
        return category2Mapper.deleteCategory2(id);
    }
}