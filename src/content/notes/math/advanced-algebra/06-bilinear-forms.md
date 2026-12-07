---
title: "高等代数 · 双线性函数"
description: "从双线性函数的矩阵表示出发，梳理对称与反对称形式、矩阵合同和二次型。"
date: 2026-09-07
category: math
tags: ["高等代数","双线性函数","二次型"]
topic: "高等代数"
topicSlug: "advanced-algebra"
order: 6
slug: algebra-bilinear-forms
---

## 6.1 双线性函数

### 双线性函数

$V$是域$F$上的线性空间，若映射$f:V\times V\rightarrow F$满足，对任意$\boldsymbol a_1,\boldsymbol a_2,\boldsymbol b_1,\boldsymbol b_2,\boldsymbol a,\boldsymbol b\in V,k_1,k_2\in F$，满足

1. $f(k_1\boldsymbol a_1+k_2\boldsymbol a_2,\boldsymbol b)=k_1f(\boldsymbol a_1,\boldsymbol b)+k_2f(\boldsymbol a_2,\boldsymbol b)$；
2. $f(\boldsymbol a,k_1\boldsymbol b_1+k_2\boldsymbol b_2)=k_1f(\boldsymbol a,\boldsymbol b_1)+k_2f(\boldsymbol a,\boldsymbol b_2)$。

称$f$是一个**双线性函数**。

坐标和双线性函数值的讨论：

1. 取定基$\boldsymbol U=(\boldsymbol u_1,\boldsymbol u_2,\dots,\boldsymbol u_n)$；
2. 对任意$\boldsymbol\alpha,\boldsymbol\beta\in V$，坐标分别为$\boldsymbol x=(x_1,\dots,x_n)^T,\boldsymbol y=(y_1,\dots,y_n)^T$；
3. $f(\boldsymbol\alpha,\boldsymbol\beta)=f(\boldsymbol U\boldsymbol x,\boldsymbol U\boldsymbol y)=f(\sum_{i=1}^nx_i\boldsymbol u_i,\sum_{i=1}^ny_i\boldsymbol u_i)=\sum_{i=1}^n\sum_{j=1}^nx_iy_if(\boldsymbol u_i,\boldsymbol u_j)$；
4. $f(\boldsymbol\alpha,\boldsymbol\beta)=\boldsymbol x^T\begin{pmatrix}f(\boldsymbol u_1,\boldsymbol u_1)&f(\boldsymbol u_1,\boldsymbol u_2)&\dots&f(\boldsymbol u_1,\boldsymbol u_n)\\f(\boldsymbol u_2,\boldsymbol u_1)&f(\boldsymbol u_2,\boldsymbol u_2)&\dots&f(\boldsymbol u_2,\boldsymbol u_n)\\\vdots&\vdots&&\vdots\\f(\boldsymbol u_n,\boldsymbol u_1)&f(\boldsymbol u_n,\boldsymbol u_2)&\dots&f(\boldsymbol u_n,\boldsymbol u_n)\end{pmatrix}\boldsymbol y$。



### 度量矩阵

称矩阵$\boldsymbol A=(f(\boldsymbol u_i,\boldsymbol u_j))_{n\times n}$为$f$的**度量矩阵**。

1. $f$和基唯一确定一个度量矩阵；
2. $\boldsymbol A,\boldsymbol B\in\boldsymbol M_n$，若对任意$\boldsymbol x,\boldsymbol y\in V$有$\boldsymbol x^T\boldsymbol A\boldsymbol y=\boldsymbol x^T\boldsymbol B\boldsymbol y$，则$\boldsymbol A=\boldsymbol B$。

左根和右根的讨论：

1. $\{\boldsymbol a\in V:f(\boldsymbol a,\boldsymbol b)=0,\forall\boldsymbol b\in V\}$称为$f$的**左根**，它是$\boldsymbol x^T\boldsymbol A=\boldsymbol 0$的解；
2. $\{\boldsymbol b\in V:f(\boldsymbol a,\boldsymbol b),\forall\boldsymbol a\in V\}$称为$f$的**右根**，它是$\boldsymbol A\boldsymbol y=\boldsymbol 0$的解；
3. $\boldsymbol x^T\boldsymbol A=\boldsymbol 0$可转置转化为$\boldsymbol A^T\boldsymbol x=\boldsymbol 0$；
4. 显然，当$\boldsymbol A$可逆，左根和右根都是$\{\boldsymbol 0\}$。

若$f$的左根和右根都是$\{\boldsymbol 0\}$，称$f$是**非退化**的，反之称$f$是**退化**的。



度量矩阵和坐标变换的讨论：

1. 基$\boldsymbol U=(\boldsymbol u_1,\boldsymbol u_2,\dots,\boldsymbol u_n)$，基$\boldsymbol V=(\boldsymbol v_1,\boldsymbol v_2,\dots,\boldsymbol v_n)$，过渡矩阵$\boldsymbol P$；

2. $f$在$\boldsymbol U$的度量矩阵$\boldsymbol A$，在$\boldsymbol V$的度量矩阵$\boldsymbol B$；

3. 向量$\boldsymbol\alpha$在$\boldsymbol U$下的坐标为$\boldsymbol x=(x_1,x_2,\dots,x_n)$，在$\boldsymbol V$下的坐标为$\boldsymbol P^{-1}\boldsymbol x$；

   向量$\boldsymbol\beta$在$\boldsymbol U$下的坐标为$\boldsymbol y=(y_1,y_2,\dots,y_n)$，在$\boldsymbol V$下的坐标为$\boldsymbol P^{-1}\boldsymbol y$；

4. $f(\boldsymbol\alpha,\boldsymbol\beta)=\boldsymbol x^T\boldsymbol A\boldsymbol y=(\boldsymbol P^{-1}\boldsymbol x)^T\boldsymbol B(\boldsymbol P^{-1}\boldsymbol y)=\boldsymbol x^T(\boldsymbol P^T)^{-1}\boldsymbol B\boldsymbol P^{-1}\boldsymbol y$；

5. $\boldsymbol P$可逆，$\boldsymbol A=(\boldsymbol P^T)^{-1}\boldsymbol B\boldsymbol P^{-1}$，于是$\boldsymbol P^T\boldsymbol A\boldsymbol P=\boldsymbol B$。



### 合同变换

方阵$\boldsymbol A,\boldsymbol B$，若存在同阶可逆方阵$\boldsymbol P$满足$\boldsymbol B=\boldsymbol P^T\boldsymbol A\boldsymbol P$，称$\boldsymbol A$**合同**$\boldsymbol B$，记为$\boldsymbol A\simeq \boldsymbol B$。

1. 合同矩阵是相同双线性函数在不同基下的度量矩阵。
2. 合同矩阵具有相同的秩。



双线性函数的**对称**和**反对称**：

1. 双线性函数$f$，若$\forall\boldsymbol a,\boldsymbol b\in V$，满足$f(\boldsymbol a,\boldsymbol b)=f(\boldsymbol b,\boldsymbol a)$，称$f$是**对称**的；
2. 双线性函数$f$，若$\forall\boldsymbol a,\boldsymbol b\in V$，满足$f(\boldsymbol a,\boldsymbol b)=-f(\boldsymbol b,\boldsymbol a)$，称$f$是**反对称**的；
3. 对称双线性函数的度量矩阵是对称的，反对称双线性函数的度量矩阵是反对称的。

对称矩阵简化的讨论：

1. 若$f=0$，则度量矩阵为零矩阵；
2. 给定一组基$\boldsymbol u_1,\boldsymbol u_2,\dots,\boldsymbol u_n$，假设对前$r$个向量有$f(\boldsymbol u_i,\boldsymbol u_i)\ne0$；
3. $f(\boldsymbol u_1,\boldsymbol u_1)\ne0$，对其余$n-1$个向量，令$0=f(\boldsymbol u_1,\boldsymbol u_i+k_i\boldsymbol u_1)$，可得$k_i=-\frac{f(\boldsymbol u_1,\boldsymbol u_i)}{f(\boldsymbol u_1,\boldsymbol u_1)}$；
4. 设基为$\boldsymbol u_1,\boldsymbol u_2+k_2\boldsymbol u_1,\dots,\boldsymbol u_n+k_n\boldsymbol u_n$，则对任意$2\le i\le n$，$f(\boldsymbol u_1,\boldsymbol u_i+k_i\boldsymbol u_i)=0$；
5. 此时矩阵已经化为$(1,1)$位置为1，首行首列其余元素为0的矩阵；
6. 对$\boldsymbol u_2+k_2\boldsymbol u_1$开始的$n-1$个向量递归地重复上述过程，最终度量矩阵会化简为对角矩阵。

**定理**：域上$n$维线性空间$V$上的对称双线性函数$f$，存在$V$的基使得$f$的度量矩阵为对角矩阵。

域上$n$阶对称矩阵$\boldsymbol A$能合同于一个对角矩阵，这个对角矩阵称为$\boldsymbol A$的**合同标准形**。

**定理**：$n$阶对称矩阵$\boldsymbol A_1,\boldsymbol A_2$，$m$阶对称矩阵$\boldsymbol B_1,\boldsymbol B_2$，若$\begin{pmatrix}\boldsymbol A_1&\boldsymbol 0\\\boldsymbol 0&\boldsymbol B_1\end{pmatrix}\simeq\begin{pmatrix}\boldsymbol A_2&\boldsymbol 0\\\boldsymbol 0&\boldsymbol B_2\end{pmatrix}$且$\boldsymbol A_1\simeq\boldsymbol A_2$，则$\boldsymbol B_1\simeq\boldsymbol B_2$。



反对称矩阵简化的讨论：

1. 双线性函数$f$是反对称的，当且仅当$\forall \boldsymbol a\in V$有$f(\boldsymbol a,\boldsymbol a)=0$；（$f(\boldsymbol a,\boldsymbol a)=-f(\boldsymbol a,\boldsymbol a)$）
2. 类似对称矩阵，可以简化度量矩阵为$\mathrm{diag}(\begin{pmatrix}0&1\\-1&0\end{pmatrix},\dots,\begin{pmatrix}0&1\\-1&0\end{pmatrix},0,\dots,0)$。
3. 这样的分块对角矩阵称为反对称矩阵的**合同标准形**。
4. 域上反对称矩阵的秩是偶数。



设$f$是域上线性空间$V$的对称或反对称双线性函数，$W$是$V$的线性子空间，称$\{\boldsymbol a\in V:f(\boldsymbol a,\boldsymbol b)=0,\forall \boldsymbol b\in W\}$是$W$关于$f$的**正交补空间**。



## 6.2 二次型

### 二次型

若双线性函数$f$的两个自变量都为$\boldsymbol x=(x_1,x_2,\dots,x_n)$，则函数可写成$f(\boldsymbol x)=\sum_{i=1}^n\sum_{j=1}^na_{ij}x_ix_j$的二次齐次多项式形式，称这样的多项式为**二次型**。

1. 若$f$的度量矩阵为$\boldsymbol A$，记二次型为$\boldsymbol x^T\boldsymbol A\boldsymbol x$；
2. 同一双线性函数在不同基上对应合同的矩阵$\boldsymbol A,\boldsymbol B$和二次型，称两个二次型等价，记为$\boldsymbol x^T\boldsymbol A\boldsymbol x\cong\boldsymbol y^T\boldsymbol B\boldsymbol y$；
3. 二次型一定对称，可合同对角化为$f(\boldsymbol y)=\sum_{i=1}^nd_iy_i^2$，称为二次型的**标准形**。

**规范形**：

1. 实二次型可简化为$f(\boldsymbol z)=z_1^2+\dots+z_p^2-z_{p+1}^2-\dots-z_r^2$，称为**实二次型的规范形**。
   1. 规范形中的正项数称为**正惯性指数**，负项数称为**负惯性指数**。
   2. 实二次型的规范形唯一；
   3. 等价的实二次型具有相同的规范形，即相同的秩和正负惯性指数。
2. 复二次型可简化为$f(\boldsymbol z)=\sum_{i=1}^nz_i^2$，称为**复二次型的规范形**。
   1. 复二次型的规范形唯一；
   2. 等价的复二次型具有相同的规范形，即相同的秩。



### 正定性

若实二次型$\boldsymbol x^T\boldsymbol A\boldsymbol x$满足$\forall\boldsymbol x\in\mathbb R^n$有$\boldsymbol x^T\boldsymbol A\boldsymbol x\gt0$，称$\boldsymbol x^T\boldsymbol A\boldsymbol x$为**正定**的，$\boldsymbol A$为**正定矩阵**。

1. $n$元实二次型正定当且仅当其正惯性指数为$n$。
2. 正定矩阵$\boldsymbol A$合同于$\boldsymbol I$；
3. 矩阵正定当且仅当其任意$k$阶顺序主子式大于0。

若实二次型$\boldsymbol x^T\boldsymbol A\boldsymbol x$满足$\forall\boldsymbol x\in\mathbb R^n$有$\boldsymbol x^T\boldsymbol A\boldsymbol x\ge0$，称$\boldsymbol x^T\boldsymbol A\boldsymbol x$为**半正定**的，$\boldsymbol A$为**半正定矩阵**。

1. $n$元实二次型正定当且仅当其正惯性指数等于它的秩。
2. 正定矩阵$\boldsymbol A$合同于$\mathrm{diag}(\boldsymbol I,\boldsymbol O)$；
3. 矩阵半正定，则其任意$k$阶顺序主子式大于等于0。



若对称双线性函数$f$的度量矩阵是正定的，则称$f$是正定的。

称$\mathbb R$上线性空间$V$的正定对称双线性函数是$V$上的一个**内积**。
