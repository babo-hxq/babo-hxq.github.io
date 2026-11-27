---
title: 爬虫
published: 2026-11-21
description: 整理 Python 网络请求、网页数据解析，以及线程、进程与异步协程的用法。
category: 开发工具
tags: [Python]
lang: zh-CN
---

## web网络

#### web请求流程理解
1. 服务器渲染：在网站服务器端完成数据和html的整合，并统一返回到用户浏览器端
2. 客户端渲染：一次用户请求从服务器获得html框架，第二次用户请求获得数据，并结合html进行展示

* 两种模式的区别：服务器渲染能够直接获取数据信息，但是需要筛选提炼；**客户端渲染需要找到对应数据请求，但可直接获得js数据**

#### HTTP协议
* 常见协议：TCP/IP，SOAP，HTTP，SMTP
* HTTP协议将请求/响应消息分为三大块：
```markdown
请求行 - 请求方式（get/post） 请求url地址 协议
请求头 - 一些服务器需要的附加信息

请求体 - 存放请求参数

-----------------------------------
响应行 - 协议 状态码（404）
响应头 - 一些客户端需要的附加信息

响应体 - 返回给客户真正要用的内容（html，json）
```
* 请求头中常见信息内容：
  1. User-Agent：请求载体的身份标识（客户端浏览器和实体机信息）
  2. Referer：防盗链（请求页面来源，用于反爬）
  3. cookie：本地字符串数据信息（用户登录信息，反爬的token）
* 响应头中常见信息内容：
  1. cookie：本地字符串数据信息（用户登录信息，反爬的token）
  2. 各类字符串，一般为token字样，用于反爬和防止攻击
* 请求方式：
  * GET：显示提交，一般请求数据
  * POST：隐式提交，一般修改增添数据



## Requests模块

* requests简单入门
  * 通过GET方式进行信息爬取
    * 利用网址后续增加需求数据信息的方式，爬取对应网页
    * 简易的反爬，User-Agent浏览器信息
    * `requests.get(url, params=None, **kwargs)`，params表示在当前网页**进行条件筛查的参数**，kwargs可包括request需要的参数
  * 通过POST方式进行信息爬取
    * 利用网页多次的请求，传入请求数据信息并请求所需数据
    * `request.post(url, data=None, json=None, **kwargs)`，data为数据信息
  
* requests进阶

  * 模拟浏览器登陆（cookies处理）

    通过session对话，保存cookies信息

  * 防盗链处理

    Refer 加入到header参数，检测请求发起前的引用页判断是否该请求存在问题
  
  * VPN代理（防止被封IP）
  
    proxies 加入请求参数
  
    ```
    proxies = {
    	"https": "https://218.218.218.8:1234"
    }
    
    request.get(url, proxies = proxies)
    ```
  
    


## 数据解析

#### re解析

* 正则表达式（常用）

|           字符           |                     描述                      |
| :----------------------: | :-------------------------------------------: |
|     **\d、\D（反）**     |                **任意数字0-9**                |
|     **\w、\W（反）**     |            **字母、数字、下划线**             |
|          **.**           |          **所有单个字符，除\n、\r**           |
|           a\|b           |                 匹配字符a或b                  |
|            ()            |               匹配括号内的内容                |
| **[...]、[ ^... ] (反)** | **表示[...]内出现的字符，[a-z]表示a-z的字母** |

| 量词符 |        描述        |
| :----: | :----------------: |
|   +    | 前一字符重复>=1次  |
|   ?    | 前一字符出现0或1次 |
|  {n}   |  前一字符重复n次   |
|  {n,}  |     重复>=n次      |
| {n,m}  |     重复n到m次     |

**特别的**：`.*`匹配全部字符（贪婪匹配），`.*?`匹配**尽可能短**的字符（**惰性匹配，爬虫常用**）

* re模块

  * findall（返回列表）

  ```python
  re.findall(pattern, string, flag)->list
  ```

  * **finditer**（返回迭代器对象）

  ```python
  re.findit(pattern, string, flag)->iterator
  ```

  * search（返回match对象，找到第一个结果即返回）

  ```
  re.search(pattern, string, flag)->match
  ```

  * match（从头检索目标串，开头不满足则返回空）

  ```
  re.match(pattern, string, flag)->match
  ```

  * 预加载正则表达式，可通过obj调用上述函数对目标字符串检索

  ```python
  obj = re.compile(pattern)
  
  obj = re.compile(r"\d+")
  string = 'phone:12345, age:20'
  
  ret = obj.finditer(string)
  ```

  * 从正则表达式匹配结果中提取更详细的内容

  ```python
  s = '''
  <div class='tmy'><span id='1'>唐名扬</span><div>
  <div class='hxq'><span id='2'>示例同学</span><div>
  <div class='sjy'><span id='3'>孙嘉应</span><div>
  <div class='lx'><span id='4'>罗鑫</span><div>
  <div class='tgg'><span id='5'>宫意涛</span><div>
  '''
  
  # (?P<分组名>正则) 从正则匹配内容中提取数据信息
  obj = re.compile(r"<div class='.*?'><span id='(?P<id>\d+)'>(?P<name>.*?)</span><div>")
  
  ret = obj.finditer(s)
  
  for it in ret:
      print(it.group('id') + ' ' + it.group("name"))
  ```

  * 正则表达式提取网页源代码数据信息-[爬取豆瓣电影代码实例](D:\study program\pycharm project\spiders\test\filems_spider.py)

#### bs4解析

* HTML（heyper text markup language， 超文本标记语言）

  * 标签、属性、属性值`<标签 属性='属性值'>标记内容</标签>`
  * bs4主要通过标签及其属性值来获取目标数据位置

* BeautifulSoup的四种对象：

  * Tag，标签对象
  * NavigableString，标签内容对象（可获取标签标注的文本信息）
  * BeautifulSoup，文本对象，表示整个文本内容
  * Comment，特殊的NavigableString，能够过滤标注文本中的注释

* BeatifulSoup解析器：

  |          解析器           |                   优点                    |
  | :-----------------------: | :---------------------------------------: |
  | Python标准库(html.parser) |         内置标准库，执行速度适中          |
  |        lxml解析器         |            速度快，容错能力强             |
  |         xml解析器         |        速度快，唯一支持XML的解析器        |
  |         html5lib          | 容错性高，以浏览器方式解析文档，生成html5 |

  

* BeatifulSoup
  * `BeatifulSoup(超文本, 解析器)`
  * `find_all(name, attrs)`（name为标签名），以列表形式返回多个元素
  * `find(name)`（name为标签名），返回单个元素
* 使用BeautifulSoup完成数据解析的方法
  	1. 通过requests获取网页源代码
  	1. 通过html生成BeautifulSoup对象
  	1. 利用数据选择器（find函数）提取需要的标签（通过class等属性值选提取标签）

#### Xpath解析

Xpath是再xml文档中搜索内容的一种语言（html为xml的子集）

* Xpath的提取方法

  * 通过父子结点类似路径的方式进行标签提取`/book/name`

  * 用text()提取标记文字`/book/name/text()`

  * 通配符：

    |  符号   |            描述            |
    | :-----: | :------------------------: |
    |   //    | 从当前结点选择所有子孙结点 |
    |   /*/   |        匹配任意结点        |
    |    .    |        选取当前结点        |
    |   ..    |         选取父结点         |
    |    @    |          选取属性          |
    |   @*    |      匹配任意属性结点      |
    | /root/* |    选取root的全部子结点    |
    
    1. `/book/author//nick/text()`-author全部子代均计入提取（可有可无这中间层）
    2. `/book/author/*/nick/text()`-author的任意中间结点（必有一层）
    
  * 路径选择：
  
    * 通过Xpath提取的列表元素进行二次提取
    * 对于比较复杂的路径，可通过抓包工具选中某个标签，复制Xpath路径
  
  |         表达式          |                 描述                  |
  | :---------------------: | :-----------------------------------: |
  |      root/node[1]       | 第1个node元素（xpath从1开始计数列表） |
  |    root/node[last()]    |        root的最后一个node元素         |
  | root/node[position()<3] |          root的前2个node元素          |
  |    root/node[@lang]     |    从root的node结点中提取lang属性     |
  
  

## 并行

* 进程：资源分配的最小单位；线程：运行调度的最小单位

#### 多线程

```python
from threading import Thread		# 导包，Thread线程类

t = Thread(target=func, args=(params))		# 创建新的线程对象，传参必须是元组

t.start()

class MyThread(Thread):		# 继承Thread，自定义线程
    def run(self):
        print('MyThread')
```

#### 多进程

```python
from multiprocessing import Process

t = Process(target=func)		# 创建新的线程对象

t.start()

# 同样可以自定义进程
```

#### 线程池和进程池

* 可以将线程、进程的调度任务直接交给池完成，仅需将任务提交到池

```python
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

def func(name):
    for i in range(100):
        print(n)

with ThreadPoolExecute(50) as t:
    for i in range(100):
        t.submit(func, name=f"线程{i}")

```



#### 协程

* 协程（Coroutine），也可称微线程，一种认为控制在函数之间进行上下文切换的技术
* 允许多个协程由同一个线程执行，共同完成同一目标任务，当某个协程阻塞时，线程并不是释放cpu，而是切换另一个的协程执行
* 实现协程的主流模块
  * asyncio异步协程库（py3.4）
  * async、await关键字（py3.5）
  * greenlet模块（早期模块）
  * yield关键字
* asyncio异步协程库、async、await关键字用法
  * async定义协程函数
  * await挂起等待后接的可执行对象
  * Task对象：封装协程对象，在事件循环中添加异步执行任务，在创建task时，就已经加入到执行队列（但可能并未获得执行权，需要await才能执行完成），通常流程：
    1. 先创建 task_list 空列表;
    2.  然后用 `asyncio.create_task()` 创建 Task;
    3. 再把 Task 对象加入 task_list ;
    4. 最后使用 `await asyncio.wait` 或 `await asyncio.gather` 将 Task 对象加入事件循环中异步执行。


```python
import asyncio

# 定义协程函数
# @asyncio.corotine，3.5前顶i一协程函数的方法
async def fun(url):
    print("开始向'%s'要数据……" % (url))
    await asyncio.sleep(2)
    data = "'%s'的数据" % (url)
    return data

# 封装为协程异步函数
async def main():
    tasks = []
    for url in urls:	# urls未定义，仅作理解
        coroutine = fun(url)	# 生成协程对象
        tasks.append(ayncio.create_task(coroutine)

    # await + 可执行对象（协程对象、future、task对象->io对象）
    await asycio.wait(tasks)	# 等待对象完成

loop = asyncio.get_event_loop()
loop.run_until_complete(main())
                     
```

* `await asyncio.wait` 和 `await asyncio.gather` 的区别：
  * 都是将微线程加入到等待队列等待执行，并会将Task结果收集。但wait会返回done和pending两个值，done中为已完成Task，pending中为超时未完成的Task，需要对Task对象调用result()函数才能得到函数的返回结果；gather则直接返回result结果



#### aiohttp异步请求模块

* 通过（ClientSession）管理会话，使用方法和requests中的会话管理几乎一致

* 获取响应内容：

  * resp.history 查看重定向历史
  * resp.headers 获取响应头
  * resp.cookies 获取响应cookie
  * resp.status 获取响应状态码
  * resp.text(encoding='utf-8') 获取响应文本
  * resp.json() 获取json响应数据
  * resp.read() 获取二进制响应数据
  * resp.content.read(100) 获取流响应，每次获取100个字节

* 请求响应超时（ClientTimeout类，包含4个属性）：

  * total:整个操作时间包括连接建立，请求发送和响应读取。
  * connect:该时间包括建立新连接或在超过池连接限制时等待池中的空闲连接的连接。
  * sock_connect:连接到对等点以进行新连接的超时，不是从池中给出的。
  * sock_read:从对等体读取新数据部分之间的时间段内允许的最大超时。

  ~~~python
  import aiohttp
  import asyncio
  timeout = aiohttp.ClientTimeout(total=60)
  
  
  async def main():
      async with aiohttp.ClientSession(timeout=timeout) as sess:
          async with sess.get('http://httpbin.org/get') as resp:
              print(resp.status)
              print(await resp.text())
  ~~~

#### aiofiles异步读写模块

```python
import asyncio
import aiofiles

async def main1():
    async with aiofiles.open('filename', mode='r') as f:
        contents = await f.read()
        print(contents)


async def main2():
    async with aiofiles.open('filename') as f:
        async for line in f:
            print(line)
```
