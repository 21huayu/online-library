package com.online.library.mapper;

import com.online.library.entity.Reader;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface ReaderMapper {
    Reader selectByUsername(String userName);
    int insertReader(Reader reader);
    int updateReader(Reader reader);
    int deleteReader(Long id);
    Reader selectById(Long id);
}
