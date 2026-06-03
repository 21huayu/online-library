package com.online.library.controller;

import com.online.library.entity.Book;
import com.online.library.mapper.BookMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {
    @Autowired
    private BookMapper bookMapper;

    @GetMapping("/{id}")
    public Book getById(@PathVariable Long id) {
        return bookMapper.selectById(id);
    }

    @GetMapping("/all")
    public List<Book> getAll() {
        return bookMapper.selectAll();
    }

    @GetMapping("/search")
    public List<Book> search(@RequestParam String keyword) {
        return bookMapper.searchBooks(keyword);
    }

    @GetMapping("/byTitle")
    public List<Book> getByTitle(@RequestParam String title) {
        return bookMapper.selectByTitle(title);
    }

    @GetMapping("/byAuthor")
    public List<Book> getByAuthor(@RequestParam String author) {
        return bookMapper.selectByAuthor(author);
    }

    @GetMapping("/byPublisher")
    public List<Book> getByPublisher(@RequestParam String publisher) {
        return bookMapper.selectByPublisher(publisher);
    }

    @GetMapping("/byCategory2/{category2Id}")
    public List<Book> getByCategory2Id(@PathVariable Long category2Id) {
        return bookMapper.selectByCategory2Id(category2Id);
    }

    @GetMapping("/byCategory1/{category1Id}")
    public List<Book> getByCategory1Id(@PathVariable Long category1Id) {
        return bookMapper.selectByCategory1Id(category1Id);
    }

    @PostMapping
    public int add(@RequestBody Book book) {
        return bookMapper.insertBook(book);
    }

    @PutMapping
    public int update(@RequestBody Book book) {
        return bookMapper.updateBook(book);
    }

    @DeleteMapping("/{id}")
    public int delete(@PathVariable Long id) {
        return bookMapper.deleteBook(id);
    }
}