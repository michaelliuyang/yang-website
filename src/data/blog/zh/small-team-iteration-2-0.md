---
author: YANG
pubDatetime: 2021-08-18T14:02:00+08:00
modDatetime: 2021-08-18T05:47:18Z
title: 小团队敏捷实践2.0
slug: small-team-iteration-2-0
featured: false
draft: false
tags:
  - 敏捷
  - 研发效能
  - 迭代管理
description: 1.0阶段 1.0 一切从需求开始 在「1.0」阶段实施和使用过程中，我们发现了很多实际问题，所以整体对敏捷流
---

# 1.0阶段

[1.0](/posts/small-team-iteration-1.0)

# 一切从需求开始

在「1.0」阶段实施和使用过程中，我们发现了很多实际问题，所以整体对敏捷流程进行了一些改进和升级，以适应团队迭代的变化。

## 需求源分类

由于提出需求渠道比较多，为了便于管理，我们对需求源进行了分类，具体分类如下：

<figure class="wp-block-table">
<table class="has-fixed-layout">
<thead>
<tr>
<th>需求代号</th>
<th>描述</th>
<th>迭代版本代号</th>
</tr>
</thead>
<tbody>
<tr>
<td>Feature</td>
<td>基于产品价值的自主产品迭代</td>
<td>feature/sprintXX，如：feature/sprint40</td>
</tr>
<tr>
<td>CS</td>
<td>客户成功经理反馈的用户侧需求</td>
<td>cs/yyyyMMdd，如：cs/20210713</td>
</tr>
<tr>
<td>Tech</td>
<td>研发内部发起的技术改进或重构类需求</td>
<td>tech/模块或重构名，如：tech/mtms、tech/res</td>
</tr>
<tr>
<td>Hotfix</td>
<td>故障流程触发的线上问题修复需求</td>
<td>hotfix/yyyyMMdd，如：hotfix/20210713</td>
</tr>
</tbody>
</table>
</figure>

目前，我们团队开启Sprint的需求类型为：feature，其余类型不触发Sprint。

# 迭代流程

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-01.png" title="敏捷迭代流程" decoding="async" alt="敏捷迭代流程" />
</figure>

整体迭代分为6个阶段，分别是

1.  PRD Review：产品需求评审、用户故事评审
2.  Estimate：概要设计、工作量估算（扑克牌）
3.  Sprint Start：Jira创建Sprint、版本号、登记用户故事、创建甘特图
4.  Sprint In Progress：迭代进行中，每天10点站会同步进度
5.  Deploy：PM、UI验收、版本发布
6.  Sprint Review：迭代复盘

## 1.PRD Review

### PRD Review流程

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-02.png" title="PRD Review" decoding="async" alt="PRD Review" />
</figure>

### 参与者

- 推动：PM
- 参与：RD FE QA UI

### 输入信息

- 本次迭代的PRD。（路径「PM团队」→「产品需求」→「2021产品需求」→「产品自主迭代」→「某次迭代的PRD页面」）

### 输出信息

- 蓝湖中本次迭代原型讨论终稿
- 用户故事讨论终稿（路径「钉钉云盘」→「3-研发部」→「用户故事拆解」→「SprintXX」→「文件夹下的用户故事文件」）

> PRD

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-03.jpg" title="PRD" decoding="async" alt="PRD" />
</figure>

> 钉钉中的用户故事

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-04.jpg" title="用户故事" decoding="async" alt="用户故事" />
</figure>

## 2.Estimate

**估算方式采用的是「规划扑克估算法」。一种基于共识的估算方式（游戏），主要用于估算Scrum迭代中的开发任务的工作量问题，通过团队的共同的评估方式，使得偏差变得相对较小。**

### 什么是规划扑克

**规划扑克使用Fibonacci序列作为Story Point。Fibonacci序列是13世纪引入的数学系列数字，用于解释自然的某些形成方面，例如树的分支。通过将前两个数字相加来生成序列，以获得序列中的下一个值：0,1/2,1,2,3,5,8,13,20等。出于敏捷估计的目的，一些数字已经改变，导致以下系列：1，2，3，5，8，13，20，40，100**

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-05.png" title="规划扑克" decoding="async" alt="规划扑克" />
</figure>

扑克说明（点数约定：1 Story Point = 1 人/天）

<figure class="wp-block-table">
<table class="has-fixed-layout">
<thead>
<tr>
<th>牌</th>
<th>解释</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>不需要工作量</td>
</tr>
<tr>
<td>无穷</td>
<td>任务量大</td>
</tr>
<tr>
<td>?</td>
<td>无法估计</td>
</tr>
<tr>
<td>一杯咖啡</td>
<td>不足0.5</td>
</tr>
<tr>
<td>其他</td>
<td>按照字面意思理解点数</td>
</tr>
</tbody>
</table>
</figure>

### 估算流程

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-06.png" title="估算" decoding="async" alt="估算" />
</figure>

### 参与者

- 推动：PM
- 参与：RD FE QA

### 输入信息

- 用户故事

### 输出信息

- 用户故事的估算和优先级

> 操作步骤（一般2轮估算基本可以达成共识）
>
> - PM进行用户故事描述
> - RD / FE 的团队成员，通过面朝下的方式打出编号卡（斐波那契值：1，2，3，5，8，13，20，40）
> - 卡片同时亮出
> - 解释估算偏差，并讨论
> - 估算共识达成
>
> 估算记录表

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-07.png" title="估算记录表" decoding="async" alt="估算记录表" />
</figure>

> 估算完成后，我们把估算的结果填写到钉盘中的故事列表中，并确定故事优先级

## 3.Sprint Start

### Sprint创建&开启流程

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-08.png" title="Sprint创建&amp;开启" decoding="async" />
</figure>

### 参与者

- 推动：Scrum Master（QA）
- 参与：RD FE QA

### 输入信息

- 用户故事 & 估算结果

### 输出信息

- Sprint & Gantt

> 创建Epic

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-09.jpg" title="创建Epic" decoding="async" />
</figure>

> 创建Story

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-10.jpg" title="创建Story" decoding="async" alt="创建Story" />
</figure>

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-11.jpg" title="创建Story" decoding="async" alt="创建Story" />
</figure>

\

> Sprint面板

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-12.jpg" title="Sprint看板" decoding="async" />
</figure>

> Gantt

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-13.jpg" title="Gantt" decoding="async" alt="Gantt" />
</figure>

## 4.Sprint In Progress

### 日常流程

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-14.png" title="Sprint In Progress" decoding="async" alt="Sprint In Progress" />
</figure>

### 参与者

- 推动：Scrum Master（QA）
- 参与：RD FE QA

### 输入信息

- 站会同步

### 输出信息

- 用户故事更新

## 5.Deploy

### 验收&发布流程

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-15.png" title="Deploy" decoding="async" />
</figure>

### 参与者

- 推动：Scrum Master（QA）
- 参与：PM UI RD FE

### 输入信息

- UAT环境

### 输出信息

- 迭代发布
- Sprint Done

## 6.Sprint Review

### Review流程

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-16.png" title="Sprint Review" decoding="async" alt="Sprint Review" />
</figure>

### 参与者

- 推动：QA
- 参与：PM UI RD FE

### 输入信息

- 测试报告

### 输出信息

- 复盘结果

> 测试报告

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-17.jpg" title="Review Report" decoding="async" />
</figure>

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-18.jpg" title="Review Report" decoding="async" alt="Review Report" />
</figure>

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-19.jpg" title="Review Report" decoding="async" alt="Review Report" />
</figure>

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-20.jpg" title="Review Report" decoding="async" alt="Review Report" />
</figure>

# 总结

以上就是目前研发团队的2.0版本的敏捷迭代流程，后面需要重点改进的还是，如何引入CI、自动化测试等等手段，进一步提升测试的效率，从而更快的反馈出问题。
