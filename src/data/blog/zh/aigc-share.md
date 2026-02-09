---
author: YANG
pubDatetime: 2024-01-21T10:27:00+08:00
modDatetime: 2024-01-21T10:19:36Z
title: AIGC应用探索分享
slug: aigc-share
featured: false
draft: false
tags:
  - aigc
  - ai
  - tools
  - learning
description: 介绍AIGC的定义、生态与应用场景，并汇总常见工具与学习类示例。
---

***生成式人工智能（Artificial Intelligence Generated Content）***

## 定义

百度百科

> 生成式人工智能AIGC（Artificial Intelligence Generated Content）是人工智能1.0时代进入2.0时代的重要标志。
>
> GAN、CLIP、Transformer、Diffusion、预训练模型、多模态技术、生成算法等技术的**累积融合**，**催生了AIGC的爆发**。算法不断迭代创新、预训练模型引发AIGC技术能力质变，多模态推动AIGC内容多边形，使得AIGC具有更通用和更强的基础能力。
>
> AIGC对于人类社会、人工智能的意义是里程碑式的。短期来看AIGC改变了基础的生产力工具，中期来看会改变社会的生产关系，长期来看促使整个社会生产力发生质的突破，在这样的生产力工具、生产关系、生产力变革中，生产要素——数据价值被极度放大。

![](https://r2.ly85.dev/AIGC-Share-History.png)

- 基础的生成算法模型不断突破创新。
- 预训练模型引发了AIGC技术能力的质变。
- 多模态技术推动了AIGC的内容多样性，让AIGC具有了更通用的能力。

生产力、生产关系、生产资料的变化

![](https://r2.ly85.dev/AIGC-Share-Change.png)

## 生态体系

![](https://r2.ly85.dev/AIGC-Share-Layer.jpg)

## 基础模型

国外主要的AIGC预训练模型

![](https://r2.ly85.dev/AIGC-Share-Model.jpg)

## 场景和应用

- Tool AI
- AI工具箱
- AI导航

![](https://r2.ly85.dev/AIGC-Share-App.png)

### 国外AIGC应用

![](https://r2.ly85.dev/AIGC-Share-Inter-App.png)

### 国内AIGC应用

![](https://r2.ly85.dev/AIGC-Share-China-App.png)

### 通用类场景应用示例

#### ChatGPT

![](https://r2.ly85.dev/AIGC-Share-ChatGPT-DEMO1.jpeg)

![](https://r2.ly85.dev/AIGC-Share-ChatGPT-DEMO2.jpeg)

#### ChatPDF

ChatPDF可以将200页以内的pdf文档拖入，ChatPDF马上就自己“读懂”了整个文章的内容。首先它能够生成一个摘要大致总结文档的要点，然后用户可以在对话框进一步追问更多问题，ChatPDF能根据文档内容进行回答。

我周末在帮我儿子复习，把总结的数学错题PDF输入给了ChatPDF，右侧是他的回答，准确率还不错。

![](https://r2.ly85.dev/AIGC-Share-ChatPDF-DEMO.png)

#### 腾讯混元助手

可以在微信小程序搜索「腾讯混元助手」

集成了聊天 / 绘画 / 编程等多场景

![](https://r2.ly85.dev/AIGC-Share-HunYuan.png)

#### 通义听语

可以在微信小程序搜索「通义听语」

音频转写类，可以实时记录语音，同步实时翻译，智能总结等等

![](https://r2.ly85.dev/AIGC-Share-TongYi.png)

#### 文心一言

在APP「文心一言」

集成了聊天 / 绘画 / 编程等多场景

![](https://r2.ly85.dev/AIGC-Share-WenXin.jpeg)

#### Runway

https://runwayml.com

#### hotoke.ai

hotoke.ai是一个日本开发者开发的基于ChatGPT 的佛祖平台，已为百万人排忧解难。

我问了大家经常会在迷茫的时候思考的问题：「人生的意义是什么」

![](https://r2.ly85.dev/AIGC-Share-Hotoke.png)

### 学习场景应用示例

![](https://r2.ly85.dev/AIGC-Share-Edu-Xmind.png)

#### 多邻国

一个流行的免费语言学习应用，通过游戏化的方式帮助用户学习新的语言。（我本人一直使用，体验非常好）

美国版本新增了GPT-4功能：Max。

主要提供了基于GPT-4模型的2大功能：Explain My Answer 和 Roleplay。

##### Explain My Answer

这个功能的主要目的是让学生在练习时不仅能了解他们答案的正确性或错误性，而且还能够深入了解他们的答案背后的原因。无论答案是正确还是错误的，学生都可以与虚拟助手交流，获得关于为什么他们的答案是对还是错的简要解释，并询问示例或进一步的澄清。这有助于学生更好地理解并纠正他们的错误，从而提升学习效果。

![](https://r2.ly85.dev/AIGC-Share-Duolingo-DEMO1.gif)

##### Roleplay

![](https://r2.ly85.dev/AIGC-Share-Duolingo-DEMO2.gif)

该功能允许学生在应用程序中与虚拟角色进行真实世界对话技能的练习。学生可以通过点击角色来访问，完成挑战可以获得经验值（XP）。在这些挑战中，学生将与虚拟角色进行不同情景下的对话练习。应用程序会引导学生探讨不同的情境，比如与角色Lin讨论未来的度假计划，或者在巴黎的咖啡馆点咖啡，或者与角色Eddy一起购买家具，或者邀请朋友一起去远足。这些练习有助于学生在不同情景下练习语言交流能力，从而提高他们的语言技能水平。

#### 网易有道（AI口语老师）

和多邻国提供的roleplay场景类似，模拟各种对话场景，但是体验很一般。

API技术文档

可以进行小程序体验

#### Grammarly

Grammarly

写作辅助工具，可以提升作文写作能力

![](https://r2.ly85.dev/AIGC-Share-Grammarly-DEMO.png)

#### Khanmigo

Khanmigo基于GPT-4等模型开发了个性化学习工具，比如“辅导我”模式和针对不同科目的测验模块。对于K12主题的问题回答最准确，但对于小众主题则不太准确。

#### Quizlet（Q-Chat）

ChatGPT的AI家教Q-Chat。它是一个在线学习平台，提供各种互动学习工具，帮助孩子们理解和记忆知识。Q-Chat，作为其最新的功能，就像一个个性化的AI导师，根据每个学生的学习风格和进度，提供帮助。Q-Chat能通过提出问题和孩子进行有深度的对话，无论他们正在学习什么。它使用基于问题的苏格拉底式教学法，激发孩子的主动学习欲望，帮助他们深入理解知识。

Youtube介绍视频：https://www.youtube.com/watch?v=VLUGMzbJ3_M

#### MathGPT（未发布）

MathGPT以讲题、解题、算法等为核心，既能随机生成数学题，也能系统自动给出答案，其支持中英文，并可在移动端和PC端体验。

就目前数据而言，MathGPT能够覆盖高中、初中、小学等数学内容，代数题、应用题、计算题等，相关数学题目都可通过MathGPT来找到相应的答案，解题思路与逻辑也更加清晰明了。

***适应变化，拥抱AIGC，学会使用AIGC工具，结合自己的工作和生活，让AIGC帮助我们变得更好***

- 聊天对话类的助手：可以帮忙高效查资料、总结归纳（有条件的用国外ChatGPT，没有条件的可以用腾讯、百度、阿里的）
- 图片、视频类助手：可以通过Midjourney、Runway等工具，加速海报、对外文案的输出
- 编程助手：通过Github Copilot、Bito等助手，加速编码
