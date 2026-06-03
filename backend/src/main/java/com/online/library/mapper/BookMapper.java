package com.online.library.mapper;

import com.online.library.entity.Book;
import org.apache.ibatis.annotations.Mapper;
import java.util.List;

@Mapper
public interface BookMapper {
    Book selectById(Long id);
    List<Book> selectAll();
    List<Book> selectByTitle(String title);
    List<Book> selectByAuthor(String author);
    List<Book> selectByPublisher(String publisher);
    List<Book> selectByCategory2Id(Long category2Id);
    List<Book> selectByCategory1Id(Long category1Id);
    List<Book> searchBooks(String keyword);
    int insertBook(Book book);
    int updateBook(Book book);
    int deleteBook(Long id);
}