---
title: Conda 常用命令
published: 2026-11-20
description: 从创建环境、安装指定版本的软件包，到用 environment.yml 复现环境，按任务查找常用 Conda 命令。
category: 开发工具
tags: [Python]
lang: zh-CN
draft: false
---

## 环境管理

创建名为 `myenv` 的环境。这里沿用笔记中的 Python 3.8 作为示例。

```bash
conda create --name myenv python=3.8
```

进入这个环境后，安装和查看软件包的操作会针对当前环境。

```bash
conda activate myenv
```

| 想做什么 | 命令 |
| --- | --- |
| 列出所有环境 | `conda env list` 或 `conda info --envs` |
| 退出当前环境 | `conda deactivate` |
| 删除名为 myenv 的环境 | `conda env remove --name myenv` |

## 包管理

以 NumPy 为例，按需要选择安装、更新或卸载命令。

| 操作 | 命令 |
| --- | --- |
| 安装 NumPy | `conda install numpy` |
| 安装指定版本（示例为 1.18） | `conda install numpy=1.18` |
| 一次安装多个包 | `conda install numpy pandas matplotlib` |
| 更新 NumPy | `conda update numpy` |
| 更新 Conda | `conda update conda` |
| 卸载 NumPy | `conda remove numpy` |

## 查看和搜索

查看当前环境已安装的包及其版本：

```bash
conda list
```

查询已配置渠道中有哪些 NumPy 版本：

```bash
conda search numpy
```

## 环境配置

**导出环境。** 在要保存的环境中执行以下命令，当前目录会生成 `environment.yml`。

```bash
conda env export > environment.yml
```

**从配置文件创建环境。** 在存放该文件的目录执行：

```bash
conda env create -f environment.yml
```

**在本机克隆环境。** 以下示例复制已有的 `oldenv`，新环境名为 `newenv`。

```bash
conda create --name newenv --clone oldenv
```

## 渠道管理

渠道（channel）是 Conda 查找软件包的来源。下面以 `conda-forge` 为例。

查看已配置的渠道：

```bash
conda config --show channels
```

添加渠道：

```bash
conda config --add channels https://conda.anaconda.org/conda-forge
```

从配置中移除该渠道：

```bash
conda config --remove channels https://conda.anaconda.org/conda-forge
```

## 信息、缓存与帮助

| 想做什么 | 命令 |
| --- | --- |
| 查看 Conda 版本、环境路径和配置等信息 | `conda info` |
| 清理缓存，释放磁盘空间 | `conda clean --all` |
| 查看命令帮助 | `conda --help` |
