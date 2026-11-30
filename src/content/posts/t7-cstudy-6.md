---
title: C语言学习记录6 — 习题3
published: 2024-04-12
description: 学习记录
tags: [学习, C语言, 习题]
category: 学习
slug: t7-cstudy-6
series: "计算机知识"
---
# 习题3 — 二维数组输出回型矩阵

## 题目描述
给你一个整数n，按要求输出n∗n的回型矩阵

## 输入
输入一行，包含一个整数n
1<=n<=19

### 样例输入
```
4
```
## 输出
输出n行，每行包含n个正整数.

### 样例输出
```
1 2 3 4
12 13 14 5
11 16 15 6
10 9 8 7
```

## 解析

![这是第1张图片QwQ](./img/img_text/text7/1.webp)
![这是第2张图片QwQ](./img/img_text/text7/2.webp)
![这是第3张图片QwQ](./img/img_text/text7/3.webp)
![这是第4张图片QwQ](./img/img_text/text7/4.webp)
![这是第5张图片QwQ](./img/img_text/text7/5.webp)
![这是第6张图片QwQ](./img/img_text/text7/6.webp)

## 代码实现如下
```
#include <stdio.h>

int main(){
    int n, i, j;
    int a[20][20];
    int data = 1; //数组数据

    scanf("%d",&n);

    int up = 0, down = n-1, left = 0, right = n-1;

    //回型递增定义数组数据
    while (data <= n*n) {
        for (i = left; i <= right; i++) {
            a[up][i] = data++; 
        }
        up++;

        for (i = up; i <= down; i++) {
            a[i][right] = data++; 
        }
        right--;

        for (i = right; i >= left; i--) {
	        a[down][i] = data++;
        }
        down--;

        for (i = down; i >= up; i--) {
            a[i][left] = data++; 
        }
        left++;
    }

    //输出
    for (i = 0; i < n; i++) {
        for (j = 0; j < n; j++) {
            printf("%4d",a[i][j]);
        }
        printf("\n");
    }

    return 0;
}
```