---
author: YANG
pubDatetime: 2021-08-18T14:02:00+08:00
modDatetime: 2021-08-18T05:47:18Z
title: Agile Practice for a Small Team 2.0
slug: small-team-iteration-2-0
featured: false
draft: false
tags:
  - Engineering Management
description: "From 1.0 to 2.0: after applying 1.0, we found many practical issues, so we upgraded the agile process to fit iteration changes."
---

# Phase 1.0

[1.0](/en/posts/small-team-iteration-1-0/)

# Everything Starts from Requirements

During the 1.0 phase, we found many practical issues in implementation and usage. So we improved and upgraded the overall agile process to adapt to changes in team iterations.

## Requirement Source Categories

Because requirement channels are diverse, we categorized sources for easier management:

<figure class="wp-block-table">
<table class="has-fixed-layout">
<thead>
<tr>
<th>Requirement Code</th>
<th>Description</th>
<th>Iteration Version Code</th>
</tr>
</thead>
<tbody>
<tr>
<td>Feature</td>
<td>Product-value driven self-initiated iteration</td>
<td>feature/sprintXX, e.g. feature/sprint40</td>
</tr>
<tr>
<td>CS</td>
<td>User-side requirements from Customer Success managers</td>
<td>cs/yyyyMMdd, e.g. cs/20210713</td>
</tr>
<tr>
<td>Tech</td>
<td>Tech improvement or refactoring initiated by R&D</td>
<td>tech/module-or-refactor-name, e.g. tech/mtms, tech/res</td>
</tr>
<tr>
<td>Hotfix</td>
<td>Online issue fixes triggered by incident flow</td>
<td>hotfix/yyyyMMdd, e.g. hotfix/20210713</td>
</tr>
</tbody>
</table>
</figure>

Currently, our team only triggers Sprints for **feature** requirements. Other types do not trigger Sprints.

# Iteration Process

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-01.png" title="敏捷迭代流程" decoding="async" alt="敏捷迭代流程" />
</figure>

Overall, the iteration has 6 stages:

1. PRD Review: Product requirement review, user story review
2. Estimate: High-level design, effort estimation (planning poker)
3. Sprint Start: Create Sprint in Jira, version number, register user stories, create Gantt
4. Sprint In Progress: Iteration in progress, daily standup at 10am to sync
5. Deploy: PM & UI acceptance, release
6. Sprint Review: Iteration retrospective

## 1. PRD Review

### PRD Review Flow

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-02.png" title="PRD Review" decoding="async" alt="PRD Review" />
</figure>

### Participants

- Lead: PM
- Participants: RD FE QA UI

### Input

- PRD for this iteration. (Path: “PM Team” → “Product Requirements” → “2021 Product Requirements” → “Product Self-Iteration” → “PRD page of a specific iteration”)

### Output

- Final prototype discussion in Lanhu
- Final user story discussion (Path: “DingTalk Drive” → “3-R&D Dept” → “User Story Breakdown” → “SprintXX” → “User story files in the folder”)

> PRD

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-03.jpg" title="PRD" decoding="async" alt="PRD" />
</figure>

> User stories in DingTalk

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-04.jpg" title="用户故事" decoding="async" alt="用户故事" />
</figure>

## 2. Estimate

**We use Planning Poker. It’s a consensus-based estimation method (a game) used to estimate development effort in Scrum iterations. Through team consensus, deviation becomes relatively small.**

### What Is Planning Poker

**Planning Poker uses the Fibonacci sequence as Story Points. The Fibonacci sequence is a series of numbers introduced in the 13th century, used to explain patterns in nature (e.g., tree branching). The next value is the sum of the previous two: 0, 1/2, 1, 2, 3, 5, 8, 13, 20. For agile estimation, some numbers are adjusted to: 1, 2, 3, 5, 8, 13, 20, 40, 100.**

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-05.png" title="规划扑克" decoding="async" alt="规划扑克" />
</figure>

Poker legend (point convention: 1 Story Point = 1 person/day)

<figure class="wp-block-table">
<table class="has-fixed-layout">
<thead>
<tr>
<th>Card</th>
<th>Explanation</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>No work needed</td>
</tr>
<tr>
<td>Infinity</td>
<td>Large task</td>
</tr>
<tr>
<td>?</td>
<td>Cannot estimate</td>
</tr>
<tr>
<td>A cup of coffee</td>
<td>Less than 0.5</td>
</tr>
<tr>
<td>Others</td>
<td>Interpret points literally</td>
</tr>
</tbody>
</table>
</figure>

### Estimation Flow

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-06.png" title="估算" decoding="async" alt="估算" />
</figure>

### Participants

- Lead: PM
- Participants: RD FE QA

### Input

- User stories

### Output

- Estimates and priorities for user stories

> Steps (usually consensus is reached within 2 rounds)
>
> - PM describes the user story
> - RD / FE team members play cards face down (Fibonacci values: 1, 2, 3, 5, 8, 13, 20, 40)
> - Reveal cards simultaneously
> - Explain estimation differences and discuss
> - Reach estimation consensus
>
> Estimation record

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-07.png" title="估算记录表" decoding="async" alt="估算记录表" />
</figure>

> After estimation, we fill the results into the story list in DingTalk Drive and confirm story priorities.

## 3. Sprint Start

### Sprint Creation & Start Flow

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-08.png" title="Sprint创建&amp;开启" decoding="async" />
</figure>

### Participants

- Lead: Scrum Master (QA)
- Participants: RD FE QA

### Input

- User stories & estimation results

### Output

- Sprint & Gantt

> Create Epic

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-09.jpg" title="创建Epic" decoding="async" />
</figure>

> Create Story

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-10.jpg" title="创建Story" decoding="async" alt="创建Story" />
</figure>

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-11.jpg" title="创建Story" decoding="async" alt="创建Story" />
</figure>

\

> Sprint board

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-12.jpg" title="Sprint看板" decoding="async" />
</figure>

> Gantt

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-13.jpg" title="Gantt" decoding="async" alt="Gantt" />
</figure>

## 4. Sprint In Progress

### Daily Flow

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-14.png" title="Sprint In Progress" decoding="async" alt="Sprint In Progress" />
</figure>

### Participants

- Lead: Scrum Master (QA)
- Participants: RD FE QA

### Input

- Standup sync

### Output

- User story updates

## 5. Deploy

### Acceptance & Release Flow

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-15.png" title="Deploy" decoding="async" />
</figure>

### Participants

- Lead: Scrum Master (QA)
- Participants: PM UI RD FE

### Input

- UAT environment

### Output

- Iteration release
- Sprint Done

## 6. Sprint Review

### Review Flow

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/small-team-iteration-2-16.png" title="Sprint Review" decoding="async" alt="Sprint Review" />
</figure>

### Participants

- Lead: QA
- Participants: PM UI RD FE

### Input

- Test report

### Output

- Retrospective results

> Test report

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

# Summary

The above is the current 2.0 version of our R&D team’s agile iteration process. The key improvements ahead are introducing CI, automated testing, and other approaches to further improve testing efficiency and surface issues faster.
