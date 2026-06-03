package com.online.library.mapper;

import com.online.library.entity.BookCategory;
import org.apache.ibatis.annotations.Mapper;
import java.util.List;

@Mapper
public interface BookCategoryMapper {
    int insertBookCategory(BookCategory bookCategory);
    int insertBatch(List<BookCategory> bookCategories);
    int deleteByBookId(Long bookId);
    int deleteByCategory2Id(Long category2Id);
    int deleteBookCategory(Long bookId, Long category2Id);
    List<Long> selectBookIdsByCategory2Id(Long category2Id);
    List<Long> selectCategory2IdsByBookId(Long bookId);
}