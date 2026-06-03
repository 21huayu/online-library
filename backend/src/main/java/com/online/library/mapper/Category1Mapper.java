package com.online.library.mapper;

import com.online.library.entity.Category1;
import org.apache.ibatis.annotations.Mapper;
import java.util.List;

@Mapper
public interface Category1Mapper {
    Category1 selectById(Long id);
    List<Category1> selectAll();
    int insertCategory1(Category1 category1);
    int updateCategory1(Category1 category1);
    int deleteCategory1(Long id);
}