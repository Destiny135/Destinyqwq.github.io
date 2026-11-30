---
title: C语言学习记录1 — 习题1
published: 2024-03-18
description: 学习记录
tags: [学习, C语言, 习题]
category: 学习
slug: t2-cstudy-1
series: "计算机知识"
---
# 输出浮点数的个位数字
使用了c语言的<math.h>函数库
利用floor()函数向下取整计算
```
#include <stdio.h>
#include <math.h>

int main() {
    double n, mid_0, mid_1;
    int n_last;

    scanf("%lf",&n);
    mid_0 = floor(n/10);
    mid_1 = n - (10*mid_0);

    n_last = floor(mid_1);
    printf("%d",n_last);
   
    return 0;
}
```
