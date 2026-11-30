---
title: "使用Visual Studio 2022进行项目发行/打包"
slug: p2-exepack
published: 2024-05-09
draft: false
description: "本文档介绍使用C语言的课程设计长整数处理项目"
image: ./img/img_public/cover-vs.webp
status: "archived"
tags:
  - 学习
  - C语言
---
# 使用Visual Studio 2022进行项目发行/打包
## 1.安装扩展
安装扩展Microsoft Visual Studio Installer Projects 2022
## 2.制作安装包
2.1 右键要打包的项目的解决方案->添加->新建项目->选择setup Project。
![这是第1张图片QwQ](./img/img_project/project2/1.webp)
![这是第2张图片QwQ](./img/img_project/project2/2.webp)
2.2 为项目命名
![这是第3张图片QwQ](./img/img_project/project2/3.webp)
2.3  右键要打包的项目->在文件资源管理器中打开文件夹。
![这是第4张图片QwQ](./img/img_project/project2/4.webp)
2.4 复制打开的文件夹中的所有文件和文件夹并粘贴到Application Folder中。
![这是第5张图片QwQ](./img/img_project/project2/5.webp)
![这是第6张图片QwQ](./img/img_project/project2/6.webp)
### 文件夹功能说明
```
Application Folder：应用程序包含的文件设置。
User's Desktop：用户桌面快捷方式设置。
User's Programs Menu：用户启动菜单的快捷方式设置。
```
2.5 设置项目主输出
选择Application Folder->点击add->项目输出->设置为主输出->确定（系统会自动生成主输出文件）。
![这是第7张图片QwQ](./img/img_project/project2/7.webp)
![这是第8张图片QwQ](./img/img_project/project2/8.webp)
2.6 设置快捷方式
右击新生成的主输出文件->Create Shortcut to主输出from test (Active)依赖项(E)->将其重命名->拖至User`s Desktop文件夹
![这是第9张图片QwQ](./img/img_project/project2/9.webp)
![这是第10张图片QwQ](./img/img_project/project2/10.webp)
2.7 右击快捷方式文件->属性窗口->设置图标（icon）属性->点击Icon，选择Browse->点击Browse->双击Application Folder->点击Add File->选择.ico图标文件
![这是第11张图片QwQ](./img/img_project/project2/11.webp)
![这是第12张图片QwQ](./img/img_project/project2/12.webp)
![这是第13张图片QwQ](./img/img_project/project2/13.webp)
![这是第14张图片QwQ](./img/img_project/project2/14.webp)
2.8 右键setup Project项目，选择生成即可，生成成功或失败会有提示
![这是第15张图片QwQ](./img/img_project/project2/15.webp)
2.8 发行的exe/msi安装程序储存在目标发行项目一期的同一目录下
![这是第16张图片QwQ](./img/img_project/project2/16.webp)
![这是第17张图片QwQ](./img/img_project/project2/17.webp)
![这是第18张图片QwQ](./img/img_project/project2/18.webp)