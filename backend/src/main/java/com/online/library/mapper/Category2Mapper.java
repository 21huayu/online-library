package com.online.library.mapper;

import com.online.library.entity.Category2;
import org.apache.ibatis.annotations.Mapper;
import java.util.List;

@Mapper
public interface Category2Mapper {
    Category2 selectById(Long id);
    List<Category2> selectAll();
    List<Category2> selectByCategory1Id(Long category1Id);
    int insertCategory2(Category2 category2);
    int updateCategory2(Category2 category2);
    int deleteCategory2(Long id);
}