package com.online.library.filter;

import com.online.library.utils.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
import java.util.Collections;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter{
    private static final Logger logger = LoggerFactory.getLogger(JwtAuthenticationFilter.class);
    
    @Autowired
    private JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(HttpServletRequest request, 
        HttpServletResponse response, FilterChain filterChain) 
        throws ServletException, IOException{
        
        String requestUri = request.getRequestURI();
        String method = request.getMethod();
        
        logger.info("=== JwtAuthenticationFilter 处理请求 ===");
        logger.info("请求方法: {}", method);
        logger.info("请求路径: {}", requestUri);
        
        try{
            String jwt = extractJwtFromRequest(request);
            logger.info("提取到的 Token: {}", jwt != null ? jwt.substring(0, Math.min(20, jwt.length())) + "..." : "null");
            
            if (StringUtils.hasText(jwt)) {
                logger.info("开始解析 Token...");
                String username = jwtUtil.extractUsername(jwt);
                logger.info("解析出的用户名: {}", username);

                UsernamePasswordAuthenticationToken authentication = 
                    new UsernamePasswordAuthenticationToken(username, null, Collections.singletonList(new SimpleGrantedAuthority("ROLE_USER")));
                authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                SecurityContextHolder.getContext().setAuthentication(authentication);
                logger.info("认证信息已设置");
            } else {
                logger.info("没有 Token，跳过认证");
            }
        } catch (Exception e){
            logger.error("Token 解析失败 - 请求路径: {}, 错误: {}", requestUri, e.getMessage(), e);
        }
        
        filterChain.doFilter(request, response);
        logger.info("请求处理完成");
    }
    
    private String extractJwtFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        logger.info("Authorization Header: {}", bearerToken);
        
        if (StringUtils.hasText(bearerToken) && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        return null;
    }
}