---
author: YANG
pubDatetime: 2021-08-01T23:17:00+08:00
modDatetime: 2025-04-14T05:52:08Z
title: Code Review Practice
slug: code-review-practice
featured: false
draft: false
tags:
  - Engineering Standards
description: What is Code Review? Google says the biggest thing that makes its code so good is code review.
---

# What Is Code Review

Google Code Review’s description

> The biggest thing that makes Google’s code so good is simple: code review. At Google, no code, for any product, for any project, gets checked in until it gets a positive review.
>
> The reason Google’s code is so good is simple: code review. At Google, no code for any product or project gets merged without review.
>
> It is a culture, not a policy.

# Why It’s Needed

## Pain Points at Work

- Everyone’s code style is inconsistent
- Interfaces, classes, and names are inconsistent
- Deep logic problems are hard to catch via tests
- Complaints like “Who designed this? So many traps (maybe it was me months ago)”

## What It Brings

- Better code quality
- Team knowledge sharing
- Unified team standards
- A shared culture of good code

# What to Review

## Google Review Principles

[What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html)

- Design: Is the code well-designed and appropriate for your system?
- Functionality: Does the code behave as the author likely intended? Is the way the code behaves good for its users?
- Complexity: Could the code be made simpler? Would another developer be able to easily understand and use this code when they come across it in the future?
- Tests: Does the code have correct and well-designed automated tests?
- Naming: Did the developer choose clear names for variables, classes, methods, etc.?
- Comments: Are the comments clear and useful?
- Style: Does the code follow our style guides?
- Documentation: Did the developer also update relevant documentation?

## Our Review Principles

### Architecture and Design

- S.O.L.I.D
  - Single Responsibility Principle (SRP)
  - Open/Closed Principle (OCP)
  - Liskov Substitution Principle (LSP)
  - Interface Segregation Principle (ISP)
  - Dependency Inversion Principle (DIP)
- Consistent behavior
  - Is caching consistent? Is error handling consistent? Are error messages consistent?
  - Do the same logic/behavior go through the same code path? Another symptom of low-quality code is that the same behavior/logic appears in different places or is triggered in different ways, without a unified code path, or with copy-pasted implementations everywhere, making maintenance very hard.
- DRY principle (Don’t repeat yourself)
- Program to interfaces, not implementations
- Robustness
  - Are corner cases fully considered? Is the logic robust? Any potential bugs?
  - Any memory leaks? Any circular dependencies (language-specific, e.g., Objective‑C)? Any wild pointers?
  - Thread safety? Data access consistency?
- Error handling
  - Good error handling? e.g., network errors, IO errors
- Efficiency / performance
  - For frequent messages or large data, are time‑consuming operations handled properly?
  - What’s the time complexity of critical algorithms? Any potential performance bottlenecks?

## Style

- Engineering conventions (project structure, layering, naming, etc.)
- Apollo configuration conventions
- Naming conventions (interfaces, classes, methods, variables, etc.)
- Code style (braces, spaces, line breaks, indentation)
- Comment conventions (required comments)
- Logging conventions (log what’s necessary)
- DB SQL conventions
- URL conventions

# How to Do Code Review

## Team Prerequisites

- Git Branch Model
- Git commit messages (should clearly describe changes)

## When to Trigger

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/code-review-practice-01.png" title="Git分支模型" decoding="async" alt="Git分支模型" />
</figure>

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/code-review-practice-02.png" title="Review流程" decoding="async" alt="Review流程" />
</figure>

## Tools

- GitLab
- SonarQube

# References

- [Code Review最佳实践](https://www.cnblogs.com/dotey/p/11216430.html?hmsr=toutiao.io&utm_campaign=toutiao.io&utm_medium=toutiao.io&utm_source=toutiao.io)
- [来，一起品品 Google 的 Code Review 规范](https://mp.weixin.qq.com/s?__biz=Mzg3NjU1NzM1Mw==&mid=2247487384&idx=1&sn=5ef9d9123eccafc9bdb59a40f01306cf&chksm=cf312adef846a3c86b19c526cd3263ac7b7f1f79088d538482813d02854643a26bfdc8e0f76e&token=1491313091&lang=zh_CN#rd)
- [如何在团队中做好Code Review](https://mp.weixin.qq.com/s/R9e-2MbfBAcc1kCOZNRuYw)
- [【译】如何用人类的方式进行 Code Review（二）](https://zhuanlan.zhihu.com/p/31786640)
- [Code Review 最佳实践](https://juejin.cn/post/6844903425587544071)
- [设计模式之SOLID原则](https://zhuanlan.zhihu.com/p/82324809)
- [如何在团队中做好Code Review](https://juejin.cn/post/6844904032264257549)
