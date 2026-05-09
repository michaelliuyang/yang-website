---
author: YANG
pubDatetime: 2022-02-16T23:39:00+08:00
modDatetime: 2022-02-16T04:01:57Z
title: As an R&D Leader, How to Quantify Iteration Quality
slug: as-leader-how-to-evaluating-iteration-quality
featured: false
draft: false
tags:
  - Engineering Management
description: Why quantify? Let facts speak. Data reveals collaboration outcomes and delivery quality from a more objective angle.
---

# Why Quantify

## Let Facts Speak

Using data to reflect collaboration outcomes and the quality of delivered results is a way to surface problems from another objective angle. Avoid subjective judgments like “I think” or “I feel” when evaluating complex problems.

## Diverse Roles, Complex Collaboration

An iteration often involves many roles. Their actions and outputs all influence “iteration quality,” and those changes are usually complex. That’s why we should collect objective facts across multiple dimensions and evaluate iteration quality comprehensively.

## Iteration Should Also Iterate

Product optimization and iteration are continuous. At different stages, companies and products have very different quality requirements. The famous project management triangle is a trade-off among time, cost, and scope, and quality is affected accordingly. As the company and product evolve, we need to collect data from multiple angles and continuously analyze iteration quality, so we can make the right trade-offs for the current context and reach our product goals.

# How to Quantify

Within our team, we use a standard to evaluate iteration quality, called the “Iteration Quality Evaluation Standard,” composed as follows.

## Components of the Iteration Quality Evaluation Standard

4 dimensions + 1 score

- 4 dimensions
  - PM requirement changes (30%)
  - User Story delivery delays (10%)
  - User Story smoke test pass rate (20%)
  - Bugs (40%)
- 1 score
  - Iteration quality score

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/As-leader-how-to-evaluating-iteration-quality-01.png" title="分值组成" decoding="async" alt="分值组成" />
</figure>

<figure class="wp-block-table">
<table class="has-fixed-layout">
<thead>
<tr>
<th>Full score 10, pass 6</th>
<th>Dimension</th>
<th>Weight</th>
<th>Score</th>
</tr>
</thead>
<tbody>
<tr>
<td>PM requirement changes (after PRD finalization)</td>
<td>30%</td>
<td>3</td>
<td></td>
</tr>
<tr>
<td>User Story delivery testing delays</td>
<td>10%</td>
<td>1</td>
<td></td>
</tr>
<tr>
<td>User Story smoke test pass rate</td>
<td>20%</td>
<td>2</td>
<td></td>
</tr>
<tr>
<td>Bugs (n = total bugs / total story points)</td>
<td>40%</td>
<td>4</td>
<td></td>
</tr>
</tbody>
</table>
</figure>

# Example

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/As-leader-how-to-evaluating-iteration-quality-02.jpg" title="分值" decoding="async" alt="分值" />
</figure>

Above is a recent set of iteration data from my team. Context:

- Story points: 1 story point = 1 person-day
- Iteration flow: develop & test by story → overall regression testing → PM & UI acceptance → release → retrospective

# What Datafication Brings to the Team

- The team is accountable for the iteration
  - By presenting iteration quality with data, the team can review problems rationally and find solutions. The shared goal is: make the iteration better.
- Make “problems” transparent
- Provide a solid data foundation to improve team iteration effectiveness (any change can be reflected in data)

# Things We Want to Do but Haven’t Yet

By connecting the agile tools we use and automating iteration data collection, we can generate an “iteration quality score” and compare historical data across dimensions, thereby improving efficiency.
