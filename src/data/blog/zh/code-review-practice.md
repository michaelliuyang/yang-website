---
author: YANG
pubDatetime: 2021-08-01T23:17:00+08:00
modDatetime: 2021-08-01T05:52:08Z
title: Code Review Practice
slug: code-review-practice
featured: false
draft: false
tags:
  - Code Review
  - Sepc
  - 代码规范
description: 什么是Code Review Google Code Review的描述 The biggest thing
---

# 什么是Code Review

Google Code Review的描述

> The biggest thing that makes Google’s code so good is simple: code review. At Google, no code, for any product, for any project, gets checked in until it gets a positive review.
>
> 让谷歌的代码如此优秀的原因很简单：代码审查。在谷歌，任何产品、任何项目的代码都不会在没有审查的情况下进入代码库。
>
> 是一种文化，不是制度

# 为什么需要

## 工作中的痛点

- 每个人代码风格不统一
- 接口、类各种命名不统一
- 深层逻辑问题，测试不容易发现
- 吐槽「这TMD谁设计的，各种坑（可能是几个月前的自己）」

## 可以带给我们什么

- 提升代码质量
- 团队知识共享
- 团队统一规范
- 形成好的代码文化共识

# Review什么

## Google Review的原则

[What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html)

- Design: Is the code well-designed and appropriate for your system?
- Functionality: Does the code behave as the author likely intended? Is the way the code behaves good for its users?
- Complexity: Could the code be made simpler? Would another developer be able to easily understand and use this code when they come across it in the future?
- Tests: Does the code have correct and well-designed automated tests?
- Naming: Did the developer choose clear names for variables, classes, methods, etc.?
- Comments: Are the comments clear and useful?
- Style: Does the code follow our style guides?
- Documentation: Did the developer also update relevant documentation?

## 我们的Review原则

### 架构和设计

- S.O.L.I.D
  - 单一职责原则（SRP）
  - 开放封闭原则（OCP)
  - 里氏替换原则（LSP）
  - 接口隔离原则（ISP）
  - 依赖倒置原则（DIP）
- 行为是否统一
  - 缓存是否统一，错误处理是否统一，错误提示是否统一等等
  - 同一逻辑 / 同一行为有没有走同一Code Path。低质量程序的另一个特征是，同一行为 / 同一逻辑，因为出现在不同的地方或者被不同的方式触发，没有走同一Code Path 或者各处有一份copy的实现， 导致非常难以维护
- DRY原则（Don’t repeat your self）
- 面向接口编程，而不是面向实现编程
- 健壮性
  - 对Corner case有没有考虑完整，逻辑是否健壮？有没有潜在的bug？
  - 有没有内存泄漏？有没有循环依赖?（针对特定语言，比如Objective-C) ？有没有野指针？
  - 有没有考虑线程安全性， 数据访问的一致性
- 错误处理
  - 有没有很好的Error Handling？比如网络出错，IO出错
- 效率 / 性能
  - 对频繁消息和较大数据等耗时操作是否处理得当
  - 关键算法的时间复杂度多少？有没有可能有潜在的性能瓶颈

## Style

- 工程规范（工程结构，分层方式及命名等等）
- Apollo配置规范
- 命名规范（接口、类、方法名、变量名等）
- 代码风格（括号、空格、换行、缩进等）
- 注释规范（规定必要的注释）
- 日志规范（合理的记录必要的日志）
- DB SQL规范
- URL规范

# 如何进行Code Review

## 团队前置准备

- Git Branch Model
- Git Message（能说明提交内容的）

## 何时触发

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/code-review-practice-01.png" title="Git分支模型" decoding="async" alt="Git分支模型" />
</figure>

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/code-review-practice-02.png" title="Review流程" decoding="async" alt="Review流程" />
</figure>

## 使用工具

- Gitlab
- Sonarqube

# 参考

- [Code Review最佳实践](https://www.cnblogs.com/dotey/p/11216430.html?hmsr=toutiao.io&utm_campaign=toutiao.io&utm_medium=toutiao.io&utm_source=toutiao.io)
- [来，一起品品 Google 的 Code Review 规范](https://mp.weixin.qq.com/s?__biz=Mzg3NjU1NzM1Mw==&mid=2247487384&idx=1&sn=5ef9d9123eccafc9bdb59a40f01306cf&chksm=cf312adef846a3c86b19c526cd3263ac7b7f1f79088d538482813d02854643a26bfdc8e0f76e&token=1491313091&lang=zh_CN#rd)
- [如何在团队中做好Code Review](https://mp.weixin.qq.com/s/R9e-2MbfBAcc1kCOZNRuYw)[](https://zhuanlan.zhihu.com/p/31581735?hmsr=toutiao.io&utm_campaign=toutiao.io&utm_medium=toutiao.io&utm_source=toutiao.io)
- [【译】如何用人类的方式进行 Code Review（二）](https://zhuanlan.zhihu.com/p/31786640)
- [Code Review 最佳实践](https://juejin.cn/post/6844903425587544071)
- [设计模式之SOLID原则](https://zhuanlan.zhihu.com/p/82324809)
- [如何在团队中做好Code Review](https://juejin.cn/post/6844904032264257549)
