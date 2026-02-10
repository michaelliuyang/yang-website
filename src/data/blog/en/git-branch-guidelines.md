---
author: YANG
pubDatetime: 2020-12-25T10:31:00+08:00
modDatetime: 2025-04-14T06:11:02Z
title: Git Branch Guidelines
slug: git-branch-guidelines
featured: false
draft: false
tags:
  - CI
  - Git
  - Spec
description: Daily development pain points, the goals of branch management, and our team’s Git branching model.
---
# Problems We Face in Day-to-Day Development

- When we need to hotfix a production bug, how should we branch? Do we change `develop` or `master` directly?
- We often have multiple parallel features with different release dates, owned by different sub-teams. Managing these parallel tracks and shipping the correct code is hard.
- Everyone names branches differently, and interpretations vary. Right before release we discover the wrong branches were merged.

# Goals of Branch Management

- Commit code to the branch where it belongs.
- Be able to switch to the stable production code at any time.
- Develop multiple versions in parallel.
- Make the purpose of each branch clear and ensure operations match that purpose.
- Use Git to manage iterations, hotfixes, and feature development.

# A Reference From a Predecessor

> A successful Git branching model\
> By Vincent Driessen on Tuesday, January 05, 2010

[A successful Git branching model](https://nvie.com/posts/a-successful-git-branching-model/)

This is not official Git or GitHub documentation. It’s a personal summary based on that author’s team at the time, so it doesn’t map directly to our current workflow. After studying Git Flow, we defined our own team conventions.

# Our Conventions

<figure class="wp-block-image size-large">
<img src="https://r2.ly85.dev/git-branch-guidelines-01.jpg" title="我们的Git分支模型" decoding="async" alt="我们的Git分支模型" />
</figure>

**feature/sprintXX**

- Purpose: new feature iteration development
- Environment: DEV
- Create: from `develop`
- Delete: after release
- Restriction: none

**test/sprintXX**

- Purpose: testing for new feature iterations
- Environment: FAT
- Create: from feature branch (before each test, merge `develop` into `feature`, then merge `feature` into `test`)
- Delete: after release
- Restriction: No Push / developer merge

**hotfix/yyyyMMdd**

- Purpose: production issue fix
- Environment: FAT
- Create: from `master` (after release, merge back to `master` and `develop`)
- Delete: after release
- Restriction: none

**develop**

- Purpose: contains the latest feature code, base for `feature/sprintXX`
- Restriction: No Push / developer merge

**master**

- Purpose: stable code
- Environment: PROD
- Restriction: No Push / merge by limited maintainers

# Branch Operations

## Use rebase on `feature/sprintXX` branches

To keep a clean commit graph. `git pull` defaults to merge, so you can use rebase:

``` wp-block-code
git pull --rebase

# also set a global config
git config --global pull.rebase true
git config --global branch.autoSetupRebase always
```

## Use `no-ff` for merges

Fast-forward merges produce a straight line and hide the branch history. Using `--no-ff` makes feature branch merges explicit:

``` wp-block-code
# Merge sprint01 into develop
git merge --no-ff feature/sprint01
```
