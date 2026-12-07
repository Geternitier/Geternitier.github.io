---
title: "高等代数 · 线性映射"
description: "围绕线性映射、相似对角化和 Jordan 标准形，整理如何借助合适的基理解算子。"
date: 2026-09-07
category: math
tags: ["高等代数","线性映射","矩阵"]
topic: "高等代数"
topicSlug: "advanced-algebra"
order: 4
slug: algebra-linear-maps
---

## 5.1 代数定义

### 同态和同构

两个代数结构之间保持运算的映射称为**同态**；同态若是双射，称为**同构**。

线性空间$V,W$，若存在$\mathcal A:V\rightarrow W$，保持线性运算，即

1. $\forall x,y\in V$有$\mathcal A(x+y)=\mathcal A(x)+\mathcal A(y)$；
2. $\forall x\in V,k\in F$有$\mathcal A(kx)=k\mathcal A(x)$。

则$\mathcal A$是$V$到$W$的一个**同态**，记为$\mathrm{Hom}(V,W)$。此时称$\mathcal A$为一个**线性映射**。

1. 映射0到0：$\mathcal A(0_V)=0_W$；
2. 单向维持线性相关性：$\boldsymbol a_1,\dots,\boldsymbol a_n\in V$线性相关，则$\boldsymbol A(\boldsymbol a_1),\dots,\boldsymbol A(\boldsymbol a_n)$线性相关；

若$\mathcal A$是既是同态也是双射，称$\mathcal A$是$V$到$W$的**同构**，此时记$V\cong W$。

1. 维持线性相关性：$\boldsymbol a_1,\dots,\boldsymbol a_n\in V$线性相关当且仅当$\boldsymbol A(\boldsymbol a_1),\dots,\boldsymbol A(\boldsymbol a_n)$线性相关；
2. 映射基到基：$\boldsymbol e_1,\dots,\boldsymbol e_n$是$V$的基当且仅当$\boldsymbol A(\boldsymbol e_1),\dots,\boldsymbol A(\boldsymbol e_n)$为$W$的基。
3. 同构映射是双射，显然线性映射是同构当且仅当它是可逆的。

两个有限维线性空间同构的充要条件是它们维数相等。

**线性映射的运算**：

1. $+$：加法保持映射结果的加法，$(\mathcal A+\mathcal B)\boldsymbol v=\mathcal A\boldsymbol v+\mathcal B\boldsymbol v$。
2. $\cdot$：数乘保持映射结果的数乘，$(k\cdot\mathcal A)\boldsymbol v=k\cdot(\mathcal A\boldsymbol v)$。
3. $\circ$：乘法是映射的复合，$\mathcal A(\mathcal B\boldsymbol v)=(\mathcal A\circ\mathcal B)\boldsymbol v$。

于是$(\mathrm{Hom}(V,W),+,\cdot)$构成$F$上的线性空间，$(\mathrm{Hom}(V,V),+,\times)$构成含1环。



### 线性变换

线性空间$V$到$V$自身的线性映射称为**线性变换**。

线性空间$V$，$U$和$W$是$V$的线性子空间，$V=U\oplus W$，则$\forall\boldsymbol a\in V$，存在唯一$\boldsymbol a_1\in U,\boldsymbol a_2\in W$使得$\boldsymbol a=\boldsymbol a_1+\boldsymbol a_2$，称把$\boldsymbol a$映射到$\boldsymbol a_1$的线性映射为$V$在$U$上的**投影**，记为$\mathcal P_U$。

1. $\mathcal P(\boldsymbol a)=\begin{cases}\boldsymbol a,\boldsymbol a\in U\\\boldsymbol 0,\boldsymbol a\in W\end{cases}$，于是$\mathcal P_U^2=\mathcal P_U$；
2. $\mathcal P_U\mathcal P_W=\mathcal 0$；
3. $\mathcal P_U+\mathcal P_W=\mathcal 1$。

若线性变换$\mathcal A^2=\mathcal A$，称$\mathcal A$为**幂等变换**；若线性变换$\mathcal A,\mathcal B$有$\mathcal A\mathcal B=\mathcal 0$，称$\mathcal A$和$\mathcal B$**正交**。

若线性变换$\mathcal A^l=\mathcal 0$，称$\mathcal A$为**幂零指数**为$l$的**幂零变换**。



### 核与像

$\mathcal A\in\mathrm{Hom}(V,W)$，称$\{\boldsymbol a\in V:\mathcal A\boldsymbol a=\boldsymbol 0\}$为$\mathcal A$的**核**，记为$\mathrm{Ker}\mathcal A$；称$\mathcal A$的值域为$\mathcal A$的**像**，记为$\mathrm{Im}\mathcal A$；称$\dim\mathrm{Im}\mathcal A$为$\mathcal A$的**秩**，$\dim\mathrm{Ker}\mathcal A$为$\mathcal A$的**零度**。

1. $\mathrm{Ker}\mathcal A$是$V$的线性子空间；$\mathrm{Im}\mathcal A$是$W$的线性子空间。
2. $\mathrm{Ker}\mathcal A=\{\boldsymbol 0\}$当且仅当$\mathcal A$是单射；$\mathrm{Im}\mathcal A=W$当且仅当$\mathcal A$是满射。

**第一同构定理**：$V/\mathrm{Ker}\mathcal A\cong\mathrm{Im}\mathcal A$。

1. $\dim\mathrm{Ker}\mathcal A+\dim\mathrm{Im}\mathcal A=\dim V$；
2. $\mathcal A$是单射当且仅当$\mathcal A$是满射；
3. $\mathrm{Ker}\mathcal A\cap\mathrm{Im}\mathcal A=\{\boldsymbol 0\}$当且仅当$V=\mathrm{Ker}\mathcal A\oplus\mathrm{Im}\mathcal A$；
4. 若$\mathcal A$幂等，则$\mathcal A$是投影且有$V=\mathrm{Ker}\mathcal A\oplus\mathrm{Im}\mathcal A$。



### 矩阵表示

线性空间$V$的基$\boldsymbol V=(\boldsymbol v_1,\dots,\boldsymbol v_n)$，$W$的基$\boldsymbol W=(\boldsymbol w_1,\dots,\boldsymbol w_m)$，则

1. $\forall\mathcal A\in\mathrm{Hom}(V,W)$，$\mathcal A\boldsymbol v_i$可以唯一地由$\boldsymbol W$线性表示，即$\mathcal A\boldsymbol v_i=\boldsymbol W\boldsymbol a_i$；
2. 存在与$\mathcal A$对应的唯一矩阵$\boldsymbol A=(\boldsymbol a_1,\dots,\boldsymbol a_n)$满足$\mathcal A\boldsymbol V=\boldsymbol W\boldsymbol A$。

称这样的矩阵$\boldsymbol A$是线性映射$\mathcal A$的矩阵。

1. $\mathcal A$到$\boldsymbol A$的映射是$\mathrm{Hom}(V,W)$到$\boldsymbol M_{m\times n}$的同构，于是$\dim\mathrm{Hom}(V,W)=\dim V\dim W$；
2. $\mathrm{rank}\mathcal A=\mathrm{rank}\boldsymbol A$。



线性映射矩阵和坐标变换的讨论：

1. 向量$\vec v$在$\boldsymbol V$的坐标为$\boldsymbol x=(x_1,\dots,x_n)$，$\mathcal A\vec v$在$\boldsymbol W$的坐标为$\boldsymbol y=(y_1,\dots,y_m)$；
2. $\vec v=\boldsymbol V\boldsymbol x,\mathcal A\vec v=\boldsymbol W\boldsymbol y$，即$\mathcal A\boldsymbol V\boldsymbol x=\boldsymbol W\boldsymbol y$；
3. 又$\mathcal A\boldsymbol V=\boldsymbol W\boldsymbol A$，代入得$\boldsymbol W\boldsymbol A\boldsymbol x=\boldsymbol W\boldsymbol y$；
4. $\boldsymbol W$可逆，故$\boldsymbol A\boldsymbol x=\boldsymbol y$。

线性变换在不同基下矩阵表示的讨论：

1. 基$\boldsymbol U=(\boldsymbol u_1,\boldsymbol u_2,\dots,\boldsymbol u_n)$，基$\boldsymbol V=(\boldsymbol v_1,\boldsymbol v_2,\dots,\boldsymbol v_n)$，过渡矩阵$\boldsymbol P$；
2. $\mathcal A$在$\boldsymbol U$的矩阵$\boldsymbol A=(\boldsymbol a_1,\boldsymbol a_2,\dots,\boldsymbol a_n)$，在$\boldsymbol V$的矩阵$\boldsymbol B=(\boldsymbol b_1,\boldsymbol b_2,\dots,\boldsymbol b_n)$；
3. 向量$\vec v$在$\boldsymbol U$下的坐标为$\boldsymbol x=(x_1,x_2,\dots,x_n)$，在$\boldsymbol V$下的坐标为$\boldsymbol y=(y_1,y_2,\dots,y_n)$；
4. 根据坐标变换规律，$\boldsymbol x=\boldsymbol P\boldsymbol y$，$\boldsymbol A\boldsymbol x=\boldsymbol P(\boldsymbol B\boldsymbol y)$，代入可得$\boldsymbol A\boldsymbol P\boldsymbol y=\boldsymbol P\boldsymbol B\boldsymbol y$；
5. 又$\boldsymbol P$为可逆矩阵，因此$\boldsymbol P^{-1}\boldsymbol A\boldsymbol P=\boldsymbol B$。



## 5.2 相似对角化

### 相似定义

$\mathcal A\in\mathrm{Hom}(V,V)$在基$\boldsymbol a_1,\dots,\boldsymbol a_n$的矩阵为$\boldsymbol A$，在基$\boldsymbol b_1,\dots,\boldsymbol b_n$的矩阵为$\boldsymbol B$，基$\boldsymbol a_1,\dots,\boldsymbol a_n$到$\boldsymbol b_1,\dots,\boldsymbol b_n$的过渡矩阵为$\boldsymbol P$，则$\boldsymbol B=\boldsymbol P^{-1}\boldsymbol A\boldsymbol P$，称$\boldsymbol A$和$\boldsymbol B$相似，记为$\boldsymbol A\sim \boldsymbol B$。

若$\boldsymbol A\sim \boldsymbol B$，

1. $\mathrm{rank}\boldsymbol A=\mathrm{rank}\boldsymbol B$；
2. $|\boldsymbol A|=|\boldsymbol B|$；



### 不变子空间

线性变换降维的讨论：

1. 线性变换对基的不同向量的变换可能是相互独立的；
2. 如果能把基分成多个向量组计算，可以降低计算的维度，极大简化计算；
3. 基的分组等价于把整个线性空间分解为线性子空间的直和；
4. 可以尝试把线性空间分解为多个低维子空间，线性变换在每个子空间独立进行。

$\mathcal A\in\mathrm{Hom}(V,V)$，若$V$的线性子空间$W$满足$\forall\boldsymbol a\in W$有$\mathcal A\boldsymbol a\in W$，称$W$是$\mathcal A$的**不变子空间**。

1. $\{\boldsymbol 0\},V$都是$\mathcal A$的不变子空间，称为**平凡不变子空间**；
2. $\mathrm{Ker}\mathcal A,\mathrm{Im}\mathcal A$是$\mathcal A$的不变子空间；
3. $\mathcal A\mathcal B=\mathcal B\mathcal A$，则$\mathrm{Ker}\mathcal B,\mathrm{Im}B$也是$\mathcal A$的不变子空间。
4. $\mathcal A$在$W$上的**限制**$\mathcal A|W$（即把定义域限制在$W$上）是$W$上的线性变换。

若$W$是$\mathcal A$的不变子空间，$\boldsymbol a_1,\dots,\boldsymbol a_r$是$W$的基，则$\mathcal A$在基$\boldsymbol a_1,\dots,\boldsymbol a_r,\boldsymbol a_{r+1},\dots,\boldsymbol a_n$下的矩阵为

$\begin{pmatrix}a_{11}&\dots&a_{1r}&a_{1,r+1}&\dots&a_{1n}\\\vdots&&\vdots&\vdots&&\vdots\\a_{r1}&\dots&a_{rr}&a_{r,r+1}&\dots&a_{rn}\\0&\dots&0&a_{r+1,r+1}&\dots&a_{r+1,n}\\\vdots&&\vdots&\vdots&&\vdots\\0&\dots&0&a_{n,r+1}&\dots&a_{nn} \end{pmatrix}=\begin{pmatrix}\boldsymbol A_1&\boldsymbol A_2\\\boldsymbol 0&\boldsymbol A_3\end{pmatrix}$，

其中$\boldsymbol A_1$是$\mathcal A|W$在基$\boldsymbol a_1,\dots,\boldsymbol a_r$下的矩阵。

1. 若$V$可以分解为$\mathcal A$的不变子空间$W_1,\dots,W_s$的直和，$W_i$的基是$V$的基的子向量组，$\mathcal A|W_i$在各自基的矩阵为$\boldsymbol A_i$，则$\mathcal A$在整体基的矩阵可表示为分块对角矩阵$\mathrm{diag}(\boldsymbol A_1,\dots,\boldsymbol A_s)$。
2. 可以通过相似变换，将线性变换降维分解为多个不变子空间内的线性变换。

若$n$维线性空间$V$是线性变换$\mathcal A$的所有一维不变子空间的直和，此时$\mathcal A$可分解为$n$个数乘，对应矩阵为对角矩阵。



### 特征子空间

一维不变子空间的讨论：

1. $\mathcal A\in\mathrm{Hom}(V,V)$的某个不变子空间$W$是一维的；
2. $\forall\boldsymbol x\in W$有$\mathcal A\boldsymbol x\in W$，由于$W$是一维空间，当$\boldsymbol x\ne0$，存在唯一$k\in F$使得$\mathcal A\boldsymbol x=k\boldsymbol x$；
3. 此时$\mathcal A|W$就是数乘。

**特征子空间**：

$\mathcal A\in\mathrm{Hom}(V,V)$，若存在$\boldsymbol a\in V,\lambda\in F$满足$\mathcal A\boldsymbol a=\lambda\boldsymbol a$，称$\lambda$是$\mathcal A$的**特征值**，$\boldsymbol a$是$\mathcal A$属于$\lambda$的一个**特征向量**，$\mathcal A$属于$\lambda$的所有特征向量构成的集合$\{\boldsymbol a\in V:\mathcal A\boldsymbol a=\lambda\boldsymbol a\}$是$V$的不变子空间，称为**特征子空间**。

1. $\mathcal A$属于$\lambda$的特征子空间等于$\mathrm{Ker}(\mathcal A-\lambda\mathcal 1)$；
2. $\mathcal A$属于不同特征值的特征子空间的交为零空间；
   1. 不同特征子空间的基线性无关；
   2. 属于不同特征值的特征向量线性无关。

**特征多项式**：使用矩阵可以方便地计算特征向量。

1. $\boldsymbol A\boldsymbol x=\lambda\boldsymbol x$，于是$(\lambda\boldsymbol I-\boldsymbol A)\boldsymbol x=\boldsymbol 0$；
2. 称$\lambda\boldsymbol I-\boldsymbol A$为$\boldsymbol A$的**特征矩阵**，其行列式$|\lambda\boldsymbol I-\boldsymbol A|$为$\boldsymbol A$的**特征多项式**；
3. $|\lambda\boldsymbol I-\boldsymbol A|=0$称为$\boldsymbol A$的**特征方程**，根称为$\boldsymbol A$的**特征根**，$\boldsymbol A$的特征值一定是特征根；
4. 将特征值$\lambda_i$代入特征方程，其解集就是$\boldsymbol A$属于$\lambda_i$的特征子空间。

特征多项式的讨论：

$|\lambda\boldsymbol I-\boldsymbol A|=\begin{vmatrix}\lambda-a_{11}&-a_{12}&\dots&-a_{1n}\\-a_{21}&\lambda-a_{22}&\dots&-a_{a_2n}\\\vdots&\vdots&&\vdots\\-a_{n1}&-a_{n2}&\dots&\lambda-a_{nn} \end{vmatrix}=0$。

1. $|\lambda\boldsymbol I-\boldsymbol A|$是以$\lambda$为不定元的$n$次多项式；
2. $\lambda^n$系数为1，$\lambda^{n-1}$系数为$-\sum_{i=1}^na_{ii}$，常数项为$(-1)^n|\boldsymbol A|$；
3. $\lambda^{n-k}$系数为$(-1)^k$乘以$\boldsymbol A$的所有$k$阶主子式的和；
4. $|\lambda\boldsymbol I-\boldsymbol A|$有$n$个复根，它们的和为$\sum_{i=1}^na_{ii}$，积为$|\boldsymbol A|$。
5. 在复数域上，矩阵一定有$n$个特征值（含重数），在实数域上，矩阵未必有$n$个特征值。
6. $|\lambda I-\boldsymbol P^{-1}\boldsymbol A\boldsymbol P|=|\boldsymbol P^{-1}||\lambda\boldsymbol I-\boldsymbol A||\boldsymbol P|=|\lambda\boldsymbol I-\boldsymbol A|$，相似矩阵具有相同特征多项式。

**相似不变量总结**：

1. 相似矩阵具有相同的秩；
2. 相似矩阵具有相同的行列式值；
3. 相似矩阵具有相同的特征多项式和特征值；
4. 称方阵$\boldsymbol A$主对角线上元素之和为**迹**，记为$\mathrm{tr}\boldsymbol A$，相似矩阵具有相同的迹。



### 对角化

特征子空间的讨论：

1. $\lambda$的特征子空间就是$(\lambda\boldsymbol I-\boldsymbol A)\boldsymbol x=\boldsymbol 0$的解，也就是$\lambda\boldsymbol I-\boldsymbol A$的核；
2. 由于$|\lambda\boldsymbol I-\boldsymbol A|=0$，特征子空间的维数大于等于1，称特征子空间的维数为$\lambda$的**几何重数**；
3. 称$\lambda$作为$|\lambda\boldsymbol I-\boldsymbol A|=0$的根的重数为$\lambda$的**代数重数**，$1\le$几何重数$\le$代数重数；
4. 可以发现特征子空间的直和未必是整个线性空间。

当$\mathcal A\in\mathrm{Hom}(V,V)$的特征子空间的直和是$V$，$V$可分解为$n$个一维不变子空间，线性变换可分解为$n$个数乘变换。在这$n$个一维子空间的基下，$\mathcal A$的矩阵是对角矩阵，此时称线性变换**可对角化**。

$n$维线性空间$V$上的线性变换$\mathcal A$可对角化的几个**充要条件**：

1. $\mathcal A$的所有特征子空间的直和为$V$。
2. $\mathcal A$的所有特征子空间维数和为$n$。
3. $\mathcal A$有$n$个线性无关的特征向量（以这些特征向量为基，$\mathcal A$的矩阵为对角矩阵）。
4. $\mathcal A$的每个特征值的几何重数等于代数重数。

常用充分条件：$\mathcal A$有$n$个不同特征值，则$\mathcal A$可对角化。



特征值和特征子空间的进一步讨论：

1. 线性变换的矩阵可以按特征值分解为分块对角矩阵，每个分块的维数等于特征值的代数重数。这意味着每个特征值对应的不变子空间的维数为代数重数；
2. 特征值的数乘变换仅仅是一维变换，代表的是一维不变子空间，实际上，可以有由多维变换维持的多维不变子空间；
3. 每个分块可以分解出的对角分块数等于几何重数，其他分块都是多维。也就是说，一个特征值对应的不变子空间可被分解为一维不变子空间的维数就是几何重数，其余维数由多维变换维持不变；
4. 特征子空间其实是特征值对应的不变子空间的线性子空间；
5. 一个特征值对应的完整不变子空间也称为广义特征子空间，其维数等于代数重数。



## 5.3 Jordan标准形

### 最小多项式

多项式分解和不变子空间的讨论：

1. $\mathcal Af(\mathcal A)=f(\mathcal A)\mathcal A$，因此$\mathrm{Ker}f(\mathcal A)$是$\mathcal A$的不变子空间；
2. 多项式$f,g$互素，则存在$u,v$使得$uf+vg=\mathcal 1$，代入$\mathcal A$得$u(\mathcal A)f(\mathcal A)+v(\mathcal A)g(\mathcal A)=\mathcal 1$；
3. 若$\exists\boldsymbol x\in\mathrm{Ker}f(\mathcal A)\cap\mathrm{Ker}g(\mathcal A),\boldsymbol x\ne\boldsymbol 0$，则上式两边乘$\boldsymbol x$，有$\boldsymbol 0=\boldsymbol x$，矛盾；
4. 于是当多项式$f,g$互素，$\mathrm{Ker}f(\mathcal A)\cap\mathrm{g(\mathcal A)}=\{\boldsymbol 0\}$；
5. 因此可以将线性变换的特征多项式进行因式分解，不同因式所得不变子空间不相交。

若多项式$f$使得$f(\mathcal A)=\mathcal 0$，称$f$为$\mathcal A$的**零化多项式**。

**定理**：$\mathcal A$的特征多项式是$\mathcal A$的零化多项式。即将$\mathcal A$代入特征方程中，等式仍成立。

线性变换非零的零化多项式中的首1多项式称为**最小多项式**。

1. 线性变换的最小多项式是唯一的。
2. $m$是线性变换的最小多项式，$f$也是零化多项式，则$m|f$。
3. 相似矩阵有相同最小多项式。
