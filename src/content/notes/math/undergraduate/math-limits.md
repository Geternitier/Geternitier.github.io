---
title: "极限"
description: "从度量空间中的函数极限出发，梳理无穷小、连续性与闭区间上连续函数的性质。"
date: 2026-12-07
category: math
tags: ["度量空间", "函数极限", "无穷小", "连续性"]
topic: "本科"
topicSlug: "undergraduate"
order: 2
slug: math-limits
---

## 1. 函数的极限

### 度量空间

称具有一定结构的集合为一个空间。

度量空间是定义了距离函数$d:X\times X\rightarrow\mathbb R$的集合$X$，且满足

1. 距离值非负：对任意$x,y\in X$有$d(x,y)\geq0$，且$d(x,y)=0$当且仅当$x=y$。
2. 距离的对称性：对任意$x,y\in X$有$d(x,y)=d(y,x)$。
3. 距离的三角不等式：对任意$x,y,z\in X$有$d(x,y)+d(y,z)\geq d(x,z)$。

度量空间的研究概念：邻域、聚点、内点、连通、有界

1. 正数$\delta$，$x\in X$，称$\{y\in X:d(x,y)\lt\delta\}$为$x$的$\delta$**邻域**，记为$N_\delta(x)$；

   称$N_\delta(x)-\{x\}$为$x$的去心$\delta$邻域，记为$\mathring N_\delta(x)$。

2. 称点$p$为$X$的**聚点**，当对任意小正数$\delta$，总有$q\in X$满足$q\in \mathring N_\delta(p)$。

   - $p\in X$且$p$不是$X$的聚点，称$p$为$X$的**孤立点**。
   - $X$的所有聚点属于$X$，称$X$为**闭集**。
   - $E$在$X$**稠密**表示$X$的每个点是$E$的聚点或属于$E$。

3. 称$p$为$X$的**内点**，若存在邻域$N_r(p)\subset X$。

   - $X$的所有点是内点，称$X$为开集。

4. 分离和连通：度量空间的两个子集$A$和$B$，

   - 若$\overline A\cap B=\varnothing\land A\cap\overline B=\varnothing$，称$A$和$B$**分离**。
   - $E$**连通**，则$E$不是两个分离集合的并。

5. 边界点和开区域、闭区域：

   1. 对任意的$\delta\gt0$，$N_\delta(P_0)$中既有点属于$G$，又有点不属于$G$，称$P_0$是$G$的**边界点**。
      - $G$的全部边界点的集合称为$G$的边界，记为$\partial A$。
   2. 若$G$既是开集，也是连通集，则称$G$为**开区域**。
   3. 若存在非空开区域$A$，使得$G = A\cap\partial A$，则称$G$为**闭区域**。

6. 设$Y$是度量空间，称$Y$有界，当且仅当存在$M\gt0$，对任意的$a,b\in Y$有$d(a,b)\leq M$。

   - $f:X\rightarrow Y$有界即函数的值域有界。
   - $\{d(x,y):x,y\in E\}$的上确界称为集合的直径。



### 函数极限

$f:X\rightarrow Y$，$X,Y$为度量空间，$p$为$X$的聚点，$q\in Y$，

1. 对任意小的正数$\varepsilon$，总存在$\delta\gt0$，对任意的$x\in \mathring N_\delta(p)$，满足$d(f(x),q)\lt\varepsilon$，则称$q$为$f$在点$p$的**极限**，记为$\lim_{x\rightarrow p}f(x)=q$。
2. 也称当$x$趋于$p$时，$f(x)$趋于$q$，记为当$x\rightarrow p$，$f(x)\rightarrow q$。

函数极限的蕴含性质：

1. 唯一性：$f$在点$p$的极限存在，则该极限的值唯一。
2. 局部有界性：由定义，对任意小的正数$\varepsilon$，总有点$p$的一个邻域使函数值在$\mathring N_\varepsilon(q)$中。
   - 对应实函数的局部有界性和局部保号性。

一元实函数极限的性质：

1. 运算法则：$f,g:X\rightarrow\mathbb R$，设$\lim f(x)=A,\lim g(x)=B$，有
   1. $\lim[kf(x)+lg(x)]=kA+lB$，其中$k,l$为常数（标量）。
   2. $\lim[f(x)·g(x)]=AB$。
   3. $\lim\frac{f(x)}{g(x)}=\frac AB,B\ne0$。
2. 极限存在的充分条件：$f,g,h:\mathbb R\rightarrow\mathbb R$，
   1. 夹逼准则：$f(x),g(x),h(x)$在$a$的某个去心邻域上有定义，满足$f(x)\le g(x)\le h(x)$，且$f(x)$和$h(x)$在$x→a$的极限为$A$，则$g(x)$在$x→a$的极限为$A$。
   2. 单调有界准则：$f(x)$在$p$的左邻域单调且有界，则其左极限存在，右极限类似；左右极限存在且相等则极限存在。

二元实函数极限（二重极限）和累次极限：$f:\mathbb R^2\rightarrow \mathbb R$，

1. 若对于任意的$y$，$\lim_{x\rightarrow x_0}f(x,y)$存在，则这个极限是与$y$有关的函数，记为$\varphi(y)$。

   若$\lim_{y\rightarrow y_0}\varphi(y)$也存在，设为$A$，则称$A$为函数$f(x,y)$在点$(x_0,y_0)$处先对$x$后对$y$的累次极限，记为$\lim_{y\rightarrow y_0}\lim_{x\rightarrow x_0}f(x,y)=A$。

2. 二元函数的二重极限与累次极限是两个不同的概念。二重极限存在不能得出累次极限存在，累次极限存在也不能得出二重极限存在。

3. 若二重极限和累次极限都存在，则两者必相等。



### 无穷小

实函数极限的子概念：无穷小，$f:X\rightarrow\mathbb R$，

1. 若当$x\rightarrow p$有$f(x)\rightarrow0$，称$f(x)$为$x\rightarrow p$时的无穷小。
2. 如果当$x\rightarrow p$有$f(x)\rightarrow0,g(x)\rightarrow0$，且当$x\rightarrow p$时有
   1. $\frac{f(x)}{g(x)}=0$，称$f(x)$为$g(x)$的高阶无穷小。
   2. $\frac{f(x)}{g(x)}=c\neq0$，称$f(x)$为$g(x)$的同阶无穷小。
   3. $\frac{f(x)}{g(x)^k}=c\neq0$，称$f(x)$为$g(x)$的$k$阶无穷小。
   4. $\frac{f(x)}{g(x)}=1$，称$f(x)$为$g(x)$的等价无穷小。

无穷小的蕴含性质：

1. 有限个无穷小的和是无穷小。
2. 有界函数和无穷小的积是无穷小。
3. 有限个无穷小的积是无穷小。



## 2. 函数的连续性

### 连续

度量空间$X$和$Y$，$E\subset X$，$f:E\rightarrow Y$，$\forall\varepsilon\gt0,\exists\delta\gt0$使得$\forall x\in N_\delta(p)$有$d(f(x),f(p))\lt\varepsilon$，称$f$在$p$连续。若$f$在$E$的每一点连续，称$f$在$E$连续。



### 间断点

定义域上不满足函数连续的点为间断点。

一元实函数$f:\mathbb R\rightarrow\mathbb R$的间断点分类：

1. 第一类间断：$f(x)$在$x_0$的左右极限都存在。
   - $f(x)$在$x_0$的左极限不等于右极限：跳跃间断点。
   - $f(x)$在$x_0$的左极限等于右极限：可去间断点。

2. 第二类间断：$f(x)$在$x_0$的左右极限至少有一个不存在。
   - $f(x)$在$x_0$的一侧极限为无穷：无穷间断点。
   - $f(x)$在$x_0$的极限振荡不存在：振荡间断点。



## 3. 实函数的研究性质

$f:\mathbb R\rightarrow \mathbb R$

### 单调性

对任意的$x_1,x_2\in X$，若当$x_1\lt x_2$，

1. 总有$f(x_1)\lt f(x_2)$，称$f$在$X$单调递增。
2. 总有$f(x_1)\gt f(x_2)$，称$f$在$X$单调递减。

- 单调的函数一定是单射。



### 奇偶性

若$X\subset\mathbb R$且$X$关于0对称，且

1. 对任意的$x\in X$，有$f(-x)=f(x)$，称$f$为偶函数。
2. 对任意的$x\in X$，有$f(-x)=-f(x)$，称$f$为奇函数。



### 周期性

存在正数$T$，对任意的$x\in X$有$x+T\in X$且$f(x+T)=f(x)$，称$T$为$f$的一个周期。



### 闭区间连续函数的性质

$f:\mathbb R^n\rightarrow\mathbb R$，

1. 有界和最值：闭区间上的连续函数必然有界，因而一定有最值。
   - 连续函数的定义域具有紧致性，则其值域也具有紧致性。

2. 介值和零点：$f:E\rightarrow\mathbb R,a,b\in E$，$E$为有界闭区域，

   则对任意的$y$满足$y$在$f(a)$和$f(b)$之间，必有$x\in(a,b)$使$f(x)=y$。

   于是若$f(a)·f(b)\lt0$，必有$x\in(a,b)$使$f(x)=0$。

   - 连续函数的定义域具有连通性，则其值域也具有连通性。
