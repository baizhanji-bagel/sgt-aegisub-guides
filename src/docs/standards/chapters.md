---
title: 章节规范
group: 规范
order: 1
---

> [!NOTE]
> 由于绿茶字幕组的视频章节一般由负责时轴的人员来写，所以将关于章节的规范一并写在「规范」中。对于章节的命名同样仅供参考。

## 章节类型

**Avant**（导入）：

- 正片开始前，通常为片头曲开始前的剧情

**Opening**（片头曲）：

- 如果没有片头曲，则改用 **Intro**（开场介绍）

**Story**（正片）：

- 也可分为 **A Part**（前半段剧情）和 **B Part**（后半段剧情）
  - **A Part** 和 **B Part** 间通常会插入 **Eye-catch**（过场动画）
  - 有时可能会用到 **C Part**

**Ending**（片尾曲）：

- 如果没有片尾曲，则改用 **Credit**（制作人员表）

**Post-Credit**（片尾彩蛋）：

- 放完片尾曲/制作人员表之后的内容

**Next Episode**（下集预告）：

- 下集预告的内容

## 章节格式

```ini
CHAPTER01=00:00:00.000
CHAPTER01NAME=Avant
CHAPTER02=00:00:27.027
CHAPTER02NAME=Opening
CHAPTER03=00:01:57.034
CHAPTER03NAME=Story
CHAPTER04=00:22:05.533
CHAPTER04NAME=Ending
CHAPTER05=00:23:35.039
CHAPTER05NAME=Next Episode
```

00:00:00.000 中的单位分别为 `时:分:秒.毫秒`。

时间点取**关键帧**（即切换画面的这一帧）。可以使用 Aegisub 打开视频，找到每部分的开始时间并复制（当定位到关键帧时，Aegisub 的视频预览框下方的时间码背景会变为浅绿色）。没有 OP 或 ED 时的 Intro 和 Credit 的开始时间和结束时间可参考画面中 Staff 人员姓名的出现和消失时间，并定位到距离最近的关键帧。

## 章节文件命名

此项为非强制要求。

参考字幕文件名，章节文件命名为 `[Studio GreenTea] <title> [<ep>][Chapter].txt`，如：

```
[Studio GreenTea] Seitokai ni mo Ana wa Aru [01][Chapter].txt
```
