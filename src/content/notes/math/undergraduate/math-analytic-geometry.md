---
title: "解析几何初步"
description: "用向量、线性空间与度量空间描述几何空间，讨论直线、平面、曲线与曲面。"
date: 2026-12-07
category: math
tags: ["几何向量", "度量空间", "直线", "平面", "曲面"]
topic: "本科"
topicSlug: "undergraduate"
order: 6
slug: math-analytic-geometry
---

解析几何的主要内容是三维几何空间的线性结构和度量结构，以及几何图形的分类与性质。



## 1. 几何空间

几何空间$V$是空间中所有点组成的集合。



### 1.1 几何向量

1. 既有大小，也有方向的量称为向量，记为$\boldsymbol a,\boldsymbol b,\boldsymbol c,...$。
2. 向量可以用有向线段来表示，线段的长度为向量的大小，线段的指向为向量的方向。
   - 长度相等且方向相同的有向线段表示相同的向量。
   - 向量的长度记为$|\boldsymbol a|$。
   - 长度为0的向量称为零向量，记为$\boldsymbol 0$，零向量的方向不定。
   - 长度为1的向量称为单位向量。
   - 与$\boldsymbol a$长度相等但方向相反的向量称为$\boldsymbol a$的反向量，记为$-\boldsymbol a$。

任取一个点$O$为起点，以点$O$为起点，$V$中任一点$M$为终点的有向线段$\overrightarrow {OM}$，也称定位向量，一一对应$V$中的每一个点$M$，于是$V$可以看作由所有定位向量组成的集合。



### 1.2 作为线性空间

#### 几何空间是线性空间

几何空间$V$。向量的线性运算，即向量的加法和数乘。

1. 向量加法：三角形法则，$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$。
2. 向量数乘：$\forall k\in\mathbb R,\boldsymbol a\in V,k\boldsymbol a$表示长度为$k|\boldsymbol a|$的向量，若$k\gt0$，方向与$\boldsymbol a$相同，若$k\lt0$则方向相反。

显然，$V$对加法构成交换群，向量加法和数乘满足分配律，于是$(V,\mathbb R,+,\cdot)$构成线性空间。



#### 共线共面和线性相关

向量组共线或共面：

1. 如果向量组用相同起点的有向线段表示在同一条直线上，那么向量组是共线的；
2. 如果向量组用相同起点的有向线段表示在同一个平面上，那么向量组是共面的。

向量组共线或共面，等价于它们是线性相关的：

1. $\boldsymbol 0$与任意向量共线共面；
2. 非$\boldsymbol 0$向量$\boldsymbol a,\boldsymbol b$共线的充要条件是，存在唯一的$\lambda\in\mathbb R$，使得$\boldsymbol a=\lambda\boldsymbol b$。
   - 向量$\boldsymbol a,\boldsymbol b$共线的充要条件是，存在不全为0的$\lambda,\mu\in\mathbb R$，使得$\boldsymbol 0=\lambda\boldsymbol a+\mu\boldsymbol b$。
3. 非$\boldsymbol 0$向量$\boldsymbol a,\boldsymbol b,\boldsymbol c$共面的充要条件是，存在不全为0的$\lambda,\mu\in\mathbb R$，使得$\boldsymbol c=\lambda\boldsymbol  a+\mu\boldsymbol  b$。
   - 向量$\boldsymbol a,\boldsymbol b,\boldsymbol c$共面，且$\boldsymbol a,\boldsymbol b$不共线的充要条件是，存在唯一的$\lambda,\mu\in\mathbb R$，使得$\boldsymbol c=\lambda\boldsymbol  a+\mu\boldsymbol  b$。
   - 向量$\boldsymbol a,\boldsymbol b,\boldsymbol c$共面的充要条件是，存在不全为0的$\lambda,\mu,\gamma\in\mathbb R$，使得$\boldsymbol 0=\lambda\boldsymbol a+\mu\boldsymbol b+\gamma\boldsymbol c$。



#### 基和仿射坐标系

几何空间$V$中任意给定三个不共面的向量$\boldsymbol d_1,\boldsymbol d_2,\boldsymbol d_3$，则$\forall\boldsymbol m\in V$可以唯一表示成$\boldsymbol d_1,\boldsymbol d_2,\boldsymbol d_3$的线性组合。于是$\boldsymbol d_1,\boldsymbol d_2,\boldsymbol d_3$是$V$的一个基。

任取一个点$O$称为原点，称$[O;\boldsymbol d_1,\boldsymbol d_2,\boldsymbol d_3]$为几何空间的一个仿射坐标系。

1. 通过基的线性表示，可以给出几何空间中任一点的坐标。
2. 以$O$为原点，沿基向量组的三个向量方向建立坐标轴形成仿射坐标系。
3. 沿用概念：$x,y,z$轴、坐标平面和卦限，左手和右手坐标系，类比直角坐标系。

向量运算和坐标运算：

1. 向量和的坐标等于对应坐标的和，向量差的坐标等于对应坐标的差。
2. 向量数乘的坐标等于对应坐标的数乘。



### 1.3 作为度量空间

#### 几何空间是度量空间

显然，几何空间中点的距离总是遵循三角不等式，因此几何空间是度量空间。



#### 方向分量和内积

给定单位向量$\boldsymbol e\in V$，在与其垂直的平面上取两个不共线的单位向量$\boldsymbol e_1,\boldsymbol e_2$，则$\boldsymbol e,\boldsymbol e_1,\boldsymbol e_2$是$V$的一个基。对任意的$\boldsymbol a\in V$，$\boldsymbol a$可以由$[O;\boldsymbol e,\boldsymbol e_1,\boldsymbol e_2]$的唯一坐标表示，设坐标为$(x,y,z)$。

1. 显然，$\boldsymbol a$可以分解为$\boldsymbol a_1=x\boldsymbol e$与$\boldsymbol e$共线，$\boldsymbol a_2=y\boldsymbol e_1+z\boldsymbol e_2$与$\boldsymbol e$垂直。
2. $\boldsymbol a_1$称为$\boldsymbol a$在$\boldsymbol e$的内射影，也称投影，$\boldsymbol a_2$称为$\boldsymbol a$在$\boldsymbol e$的外射影。
3. $x$称为$\boldsymbol a$在$\boldsymbol e$方向的分量，记为$\prod_{\boldsymbol e}(\boldsymbol a)=|\boldsymbol a|\cos\langle\boldsymbol a,\boldsymbol e\rangle$，其中$\langle\boldsymbol a,\boldsymbol e\rangle$表示$\boldsymbol a,\boldsymbol e$的夹角。

在直角坐标系中，称$\boldsymbol a$与基向量$\boldsymbol e_1,\boldsymbol e_2,\boldsymbol e_3$所成的角度$\alpha,\beta,\gamma$称为$\boldsymbol a$的方向角，$\cos\alpha,\cos\beta,\cos\gamma$称为方向余弦，方向余弦就是方向$\boldsymbol a$的单位向量的坐标。



$\boldsymbol a,\boldsymbol b$的内积是$\boldsymbol a$在$\boldsymbol b$上的分量与$|\boldsymbol b|$的积。

1. $\boldsymbol a\cdot\boldsymbol b=|\boldsymbol a||\boldsymbol b|\cos\langle \boldsymbol a,\boldsymbol b\rangle$。
2. 内积满足交换律、数乘结合律和对向量加法的分配律。

在直角坐标系下，$\boldsymbol a=(a_1,a_2,a_3),\boldsymbol b=(b_1,b_2,b_3)$：

1. $\boldsymbol a\cdot\boldsymbol b=a_1b_1+a_2b_2+a_3b_3$。
2. $|\boldsymbol a|=\sqrt{a_1^2+a_2^2+a_3^2}$
3. $|\boldsymbol a-\boldsymbol b|=\sqrt{(a_1-b_1)^2+(a_2-b_2)^2+(a_3-b_3)^2}$

上述坐标计算性质在非正交坐标系中不成立。



#### 外积

外积给出了以$\boldsymbol a,\boldsymbol b$为邻边的平行四边形的面积和环行方向，进而给定了平面法线的一个正方向。

$\boldsymbol a,\boldsymbol b\in V$的外积$\boldsymbol a\times\boldsymbol b$仍是一个向量。

1. 外积的长度$|\boldsymbol a\times\boldsymbol b|=|\boldsymbol a||\boldsymbol b|\sin\langle\boldsymbol a,\boldsymbol b\rangle$
2. 外积的方向与$\boldsymbol a,\boldsymbol b$均垂直，且$(\boldsymbol a,\boldsymbol b,\boldsymbol a\times\boldsymbol b)$成右手系。

外积的基本性质：

1. 外积为$\boldsymbol 0$的充要条件是两个向量共线。
2. $\boldsymbol a\times\boldsymbol b$等于$\boldsymbol b$在$\boldsymbol a$的外射影与$\boldsymbol a$的外积。
3. 右手直角坐标系中，$\boldsymbol e_1\times\boldsymbol e_2=\boldsymbol e_3,\boldsymbol e_1\times\boldsymbol e_3=\boldsymbol e_2,\boldsymbol e_2\times\boldsymbol e_3=\boldsymbol e_1$。

外积的运算规律：

1. 反交换律：$\boldsymbol a\times\boldsymbol b=-\boldsymbol b\times \boldsymbol a$。
2. 数乘结合律：$(\lambda\boldsymbol a)\times\boldsymbol b=\lambda(\boldsymbol a\times\boldsymbol b)=\boldsymbol a\times(\lambda\boldsymbol b)$。
3. 左分配律：$\boldsymbol a\times(\boldsymbol b+\boldsymbol c)=\boldsymbol a\times\boldsymbol b+\boldsymbol a\times\boldsymbol c$。
4. 右分配律：$(\boldsymbol b+\boldsymbol c)\times\boldsymbol a=\boldsymbol b\times\boldsymbol a+\boldsymbol c\times\boldsymbol a$。
5. 二重外积公式：$\boldsymbol a\times(\boldsymbol b\times\boldsymbol c)=(\boldsymbol a\cdot\boldsymbol c)\boldsymbol b-(\boldsymbol a\cdot\boldsymbol b)\boldsymbol c$。
   - $\boldsymbol a\times(\boldsymbol b\times\boldsymbol c)+\boldsymbol b\times(\boldsymbol a\times \boldsymbol c)+\boldsymbol c\times(\boldsymbol a\times\boldsymbol b)=\boldsymbol 0$。

外积的坐标表示：$\boldsymbol a=(a_1,a_2,a_3),\boldsymbol b=(b_1,b_2,b_3)$

1. 仿射坐标系$[O;\boldsymbol d_1,\boldsymbol d_2,\boldsymbol d_3]$：$\boldsymbol a\times\boldsymbol b=\begin{vmatrix}\boldsymbol d_2\times\boldsymbol d_3&a_1&b_1\\\boldsymbol d_1\times\boldsymbol d_3&a_2&b_2\\\boldsymbol d_1\times\boldsymbol d_2&a_3&d_3\end{vmatrix}$。
2. 直角坐标系$[O:\boldsymbol e_1,\boldsymbol e_2,\boldsymbol e_3]$：$\boldsymbol a\times\boldsymbol b=\begin{vmatrix}\boldsymbol e_1&a_1&b_1\\\boldsymbol e_2&a_2&b_2\\\boldsymbol e_3&a_3&d_3\end{vmatrix}$。



#### 混合积

以相同起点的$\boldsymbol a,\boldsymbol b,\boldsymbol c$为邻边的平行六面体的体积为$|\boldsymbol a\times\boldsymbol b\cdot\boldsymbol c|$，$\boldsymbol a\times\boldsymbol b\cdot\boldsymbol c$称为混合积。

1. 若混合积为正，则$(\boldsymbol a,\boldsymbol b,\boldsymbol c)$构成右手系，若混合积为负，则为左手系。
2. 若混合积为0，三向量共面。

混合积的坐标表示：

1. 仿射坐标系$[O;\boldsymbol d_1,\boldsymbol d_2,\boldsymbol d_3]$：$\boldsymbol a\times \boldsymbol b\cdot\boldsymbol c=\begin{vmatrix}a_1&b_1&c_1\\a_2&b_2&c_2\\a_3&b_3&c_3\end{vmatrix}\boldsymbol d_1\times\boldsymbol d_2\cdot\boldsymbol d_3$。
2. 直角坐标系$[O;\boldsymbol e_1,\boldsymbol e_2,\boldsymbol e_3]$：$\boldsymbol a\times \boldsymbol b\cdot\boldsymbol c=\begin{vmatrix}a_1&b_1&c_1\\a_2&b_2&c_2\\a_3&b_3&c_3\end{vmatrix}$。

于是三向量共面的充要条件是$\begin{vmatrix}a_1&b_1&c_1\\a_2&b_2&c_2\\a_3&b_3&c_3\end{vmatrix}=0$，

四个点$(x_i,y_i,z_i)$共面的充要条件是$\begin{vmatrix}x_1&x_2&x_3&x_4\\y_1&y_2&y_3&y_4\\z_1&z_2&z_3&z_4\\1&1&1&1\end{vmatrix}=0$。



拉格朗日恒等式：$(\boldsymbol a\times\boldsymbol b)\cdot(\boldsymbol c\times\boldsymbol d)=\begin{vmatrix}\boldsymbol a\cdot\boldsymbol  c&\boldsymbol a\cdot\boldsymbol d\\\boldsymbol b\cdot\boldsymbol c&\boldsymbol b\cdot\boldsymbol d\end{vmatrix}$。



## 2. 空间中的线和面

线是一维的，任意维空间中的线，总能被单变量的参数方程$\boldsymbol x=\boldsymbol f(t),\boldsymbol f:\mathbb R\rightarrow V$表示；

面是二维的，任意维空间中的面，总能被双变量的参数方程$\boldsymbol x=\boldsymbol f(u,v),\boldsymbol f:\mathbb R^2\rightarrow V$表示。

### 2.1 平面和直线

#### 平面

由平面基本公理，三点确定一个平面，于是平面可以用一个点$\boldsymbol x_0$和两个向量$\boldsymbol a,\boldsymbol b$来表示。

1. 参数方程：$\boldsymbol x=\boldsymbol x_0+\lambda\boldsymbol a+\mu\boldsymbol b$。
2. 消去参数，可得普通方程：$Ax+By+Cz+D=0$。

平面方程的性质：

1. 仿射坐标系下，平面的方程一定是三元一次方程，任意的三元一次方程一定表示一个平面。
2. 向量$(x,y,z)$与平面平行或在平面上的充要条件是$Ax+By+Cz=0$。
3. 直角坐标系下，垂直于平面的向量称为平面的法向量，$(A,B,C)$是平面的一个法向量。

平面的关系：

1. 相交：普通方程的一次项系数不成比例。
2. 平行：普通方程的一次项系数成比例，但常数项不与系数成比例。
3. 重合：普通方程的一次项系数和常数成比例。

三平面交于一点的条件：联立三个方程的方程组有唯一解，即$\begin{vmatrix}A_1&B_1&C_1\\A_2&B_2&C_2\\A_3&B_3&C_3\end{vmatrix}\neq0$。



#### 直线

两点确定一条直线，于是直线可以用一个点$\boldsymbol x_0$和一个向量$\boldsymbol a$来表示。

1. 参数方程：$\boldsymbol x=\boldsymbol x_0+k\boldsymbol a$，$\boldsymbol a$称为直线的方向向量。
2. 把直线看成两个平面的交集，可得普通方程：$\begin{cases}A_1x+B_1y+C_1z+D_1=0\\A_2x+B_2y+C_2z+D_2=0\end{cases}$。

过一条直线$\begin{cases}A_1x+B_1y+C_1z+D_1=0\\A_2x+B_2y+C_2z+D_2=0\end{cases}$的所有平面称为有轴平面束，其方程为$A_1x+B_1y+C_1z+D_1+\lambda(A_2x+B_2y+C_2z+D_2)=0$。

直线的关系：给定两条直线，分别有方向向量$\boldsymbol v_1,\boldsymbol v_2$，分别经过点$M_1,M_2$

1. 平行：方向向量共线，$\overrightarrow{M_1M_2}$和方向向量不共线。
2. 重合：方向向量和$\overrightarrow{M_1M_2}$共线。
3. 相交：方向向量不共线，且方向向量与$\overrightarrow{M_1M_2}$共面。
4. 异面：方向向量不共线，且方向向量和$\overrightarrow{M_1M_2}$不共面。

直线和平面的关系：

1. 线在面上：方向向量和平面平行，且线上有任一点在面上。
2. 平行：方向向量和平面平行，且线不在面上。
3. 相交：方向向量和平面不平行。



#### 直角坐标系

直角坐标系下的垂直关系：

1. 平面垂直，即法向量垂直。
2. 直线垂直，即方向向量垂直。
3. 直线和平面垂直，即方向向量和法向量平行。

直角坐标系下的度量关系：

1. 点到平面的距离：

   $(x_0,y_0,z_0)$到$Ax+By+Cz+D=0$的距离为$\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$。

2. 点到直线的距离，直线的方向向量$\boldsymbol v$，点到直线上某点的有向线段$\boldsymbol c$，距离为$\frac{|\boldsymbol v\times\boldsymbol c|}{|\boldsymbol v|}$。

3. 直线和直线的距离：

   - 平行直线的距离，就是直线上某点到另一直线的距离。
   - 异面直线的距离，方向向量为$\boldsymbol u,\boldsymbol v$，连接向量$\boldsymbol c$：距离为$\frac{|\boldsymbol c\cdot(\boldsymbol u\times\boldsymbol v)|}{|\boldsymbol u\times\boldsymbol v|}$。
     - 即连接向量在两直线的垂线上的投影。

   直线和直线的夹角：方向向量夹角。

4. 平面和平面的距离：$Ax+By+Cz+D_1=0,Ax+By+Cz+D_2=0$，

   $d=\frac{|D_1-D_2|}{\sqrt{A^2+B^2+C^2}}$。

   平面和平面的夹角：法向量夹角。

5. 直线和平面的夹角：方向向量$\boldsymbol v$，法向量$\boldsymbol n$，

   - $\langle\boldsymbol v,\boldsymbol n\rangle\lt\frac\pi2$，夹角为$\frac\pi2-\langle\boldsymbol v,\boldsymbol n\rangle$
   - $\langle\boldsymbol v,\boldsymbol n\rangle\gt\frac\pi2$，夹角为$\langle\boldsymbol v,\boldsymbol n\rangle-\frac\pi2$。
   - 否则垂直。



### 2.2 曲面和曲线

#### 曲面和曲线

我们已经知道，曲面可以用双变量参数方程$\boldsymbol x=\boldsymbol f(u,v),\boldsymbol f:\mathbb R^2\rightarrow V$表示，曲线可以用单变量参数方程$\boldsymbol x=\boldsymbol f(t),\boldsymbol f:\mathbb R\rightarrow V$表示。向量值的每一维坐标对应一个参数函数。

曲面的普通方程为$F(x,y,z)=0$，而曲线的普通方程是两个曲面方程的联立$\begin{cases}F(x,y,z)=0\\G(x,y,z)=0\end{cases}$。



#### 旋转面、柱面和锥面

一条曲线$\Gamma$绕一条直线$l$旋转所得的曲面称为**旋转面**，其中$l$称为轴，$\Gamma$称为母线。



求旋转面：$\begin{cases}F(x,y,z)=0\\G(x,y,z)=0\end{cases}$绕直线$\frac{x-x_0}l=\frac{y-y_0}m=\frac{z-z_0}n$旋转

1. 设母线上一点$M_1(x_1,y_1,z_1)$，直线上一点$M(x_0,y_0,z_0)$。

2. 对于$M_1$旋转形成的圆上一点$P(x,y,z)$有$M_1P\perp(l,m,n),MP=M_1P$。

   即

   $$
   \begin{cases}l(x_1-x)+m(y_1-y)+n(z_1-z)=0\\(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=(x_1-x_0)^2+(y_1-y_0)^2+(z_1-z_0)^2\end{cases}\text{。}
   $$

3. 与$F(M)=0,G(M)=0$联立，消去$M$可得旋转曲面方程。



一条直线$l$沿着一条曲线$C$平移形成的曲面称为**柱面**，其中$l$称为母线，$C$称为准线。

求柱面方程：母线方向向量$\boldsymbol v$，准线方程$\boldsymbol x=\boldsymbol f(t)$，则柱面方程$\boldsymbol x=\boldsymbol f(t)+k\boldsymbol v$。



在曲线$C$上的点与曲线外的定点$M$的连线形成的曲面称为**锥面**，其中$M$称为顶点，$C$称为准线。

1. 直角坐标系中，顶点为原点的锥面方程是二次齐次方程。
2. 求锥面方程：点在锥面上，即点在准线上一点和顶点的连线（母线）上。

锥面示例：

1. 以坐标轴正方向为母线的锥面方程：$xy+yz+xz=0$。



#### 二次曲面

1. 椭球面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$。
2. 单叶双曲面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1$。
   - 范围：曲面的点都在柱面$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$上或外。
   - 形状：与$z=c$的交线为椭圆，与$yOz,xOz$的交线为双曲线。
   - 渐近锥面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=0$。
3. 双叶双曲面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=-1$。
   - 范围：$z\geq |c|$
   - 形状：与$z=c_0\gt c$的面的交线为椭圆，与$xOz,yOz$的交线为双曲线。
   - 渐近锥面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=0$。
   - 单叶双曲面的交线双曲线开口方向为$xOy$平面的直线，双叶双曲面的交线双曲线开口方向为$z$轴。
4. 椭圆抛物面：$\frac{x^2}p+\frac{y^2}q=2z,p,q\gt0$。
   - 范围：$z\geq0$。
   - 形状：与$z=c\gt0$的面的交线为椭圆，与$xOz,yOz$的交线为抛物线。
5. 双曲抛物面：$\frac{x^2}p-\frac{y^2}q=2z,p,q\gt0$。
   - 与$z=0$的交线为两条交于原点的直线；
   - 与$z=c\gt0$的交线为实轴平行$x$轴的双曲线；
   - 与$z=c\lt0$的交线为实轴平行$y$轴的双曲线；
   - 与$xOz,yOz$的交线为抛物线。



二次曲面一共17种：

1. 椭球面：
   - 点：$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=0$。
   - 椭球面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$。
   - 虚椭球面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=-1$。
2. 双曲面：
   - 单叶双曲面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1$。
   - 双叶双曲面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=-1$。
3. 抛物面：
   - 椭圆抛物面：$\frac{x^2}p+\frac{y^2}q=2z,p,q\gt0$。
   - 双曲抛物面：$\frac{x^2}p-\frac{y^2}q=2z,p,q\gt0$。
4. 二次锥面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=0$。
5. 二次柱面：
   - 直线：$\frac{x^2}{a^2}+\frac{y^2}{b^2}=0$。
   - 椭圆柱面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$。
   - 虚椭圆柱面：$\frac{x^2}{a^2}+\frac{y^2}{b^2}=-1$。
   - 一对相交平面：$\frac{x^2}{a^2}-\frac{y^2}{b^2}=0$。
   - 双曲柱面：$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$。
   - 抛物柱面：$x^2=2py$。
   - 一对平行平面：$x^2=a^2$。
   - 一对虚平行平面：$x^2=-a^2$。
   - 一对重合平面：$x^2=0$。
