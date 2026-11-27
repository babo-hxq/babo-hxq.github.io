---
title: Springboot
published: 2026-11-21
description: 结合 Spring Boot 与 Vue 项目，记录 Bean 管理、接口开发、文件上传和前端路由。
category: 开发工具
tags: [Spring Boot]
lang: zh-CN
---

## Springboot + Vue

### Springboot

#### Bean管理

* bean扫描：默认在启动类所在路径下的所有子包

  `@ComponentSacn(basePackages = "coms.***")`可以指定扫描路径

* bean注册：

  * Spring中的注册注解：
  
  ![image-20251020092158102](./files/image-20251020092158102.png)
  
  * bean注解（第三方包的注入）：
  
    ![image-20251020092706501](./files/image-20251020092706501.png)
  
    * import导入配置类（在配置类中注入bean包）
  
    ![image-20251020093547048](./files/image-20251020093547048.png)
  
    * import导入的实现接口类（导入.imports文件中列出的各个类）
  
    ```java
    public class CommonImportSelector implements ImportSelector {
        @Override
        public String[] selectImports(AnnotationMetadata importingClassMetadata) {
            // 读取配置文件的内容
            List<String> imports = new ArrayList<>();
            InputStream is = CommonImportSelector.class.getClassLoader().getResourceAsStream("common.imports");
            BufferedReader br = new BufferedReader(new InputStreamReader(is));
            String line = null;
            try {
                while ((line = br.readLine()) != null) {
                    imports.add(line);
                }
            } catch (IOException e) {
                throw new RuntimeException(e);
            } finally {
                if (br != null) {
                    try {
                        br.close();
                    } catch (IOException e) {
                        throw new RuntimeException(e);
                    }
                }
            }
            return imports.toArray(new String[0]);
        }
    }
    ```
  
    * 通过enable简化注解
  
    ![image-20251020093510080](./files/image-20251020093510080.png)
  
    
  
* 注册条件：

  ![image-20251020092219901](./files/image-20251020092219901.png)

#### 自动配置原理

![image-20251020100136204](./files/image-20251020100136204.png)

![image-20251020100303145](./files/image-20251020100303145.png)

1. 启动类，含SpringBootApplication注解（它组合了EnableAutoConfiguration)
2. EnableAutoConfiguration注解组合了Import注解（导入AutoConfigurationImportSelector类）
3. 该类实现了selectorImport方法（读取META-INF目录下的.imports文件）
4. 读取到全类名后解析注册条件（@Conditional及其衍生注解，将满足注册条件的Bean对象注入）



---

#### 开发环境（"大事件"工程）

* 环境搭建流程
  1. 执行sql脚本，准备数据表（数据库准备）
  2. 创建springboot工程，引入依赖（web、mybatis、mysql）
  3. 配置application.yml引入mybatis（数据库信息，端口、用户名、密码等）
  4. 创建包结构，准备实体类（Controller、Service、Mapper）



#### 用户接口

* 用户（User）功能接口：
  * 注册、登录
  * 获取用户信息
  * 更新用户信息
  * 更新用户头像
  * 更新用户密码

* 参数校验（注册）

  ![image-20251021085300281](./files/image-20251021085300281.png)

  ![image-20251021090041951](./files/image-20251021090041951.png)

* 用户登录

  ![image-20251021093649947](./files/image-20251021093649947.png)

* JWT令牌

  ![image-20251021101619802](./files/image-20251021101619802.png)

  * 代码（JWT的生成和验证）

    ![image-20251021102936140](./files/image-20251021102936140.png)

    ![image-20251021103011182](./files/image-20251021103011182.png)

* 用户信息

  ![image-20251021152149848](./files/image-20251021152149848.png)

  * ThreadLocal

    ![image-20251021152059525](./files/image-20251021152059525.png)

* 用户信息更新

  ![image-20251021152339814](./files/image-20251021152339814.png)

  * 用户头像

    ![image-20251021163010922](./files/image-20251021163010922.png)

  * 用户密码

    ![image-20251021165532851](./files/image-20251021165532851.png)




---

#### 文章分类接口

* 文章分类（Category）功能接口汇总：

  * 新增文章

  * 文章分类列表

  * 获取文章分类详情

  * 更新文章分类

  * 删除文章分类

* 新增文章分类

  ![image-20251022085243365](./files/image-20251022085243365.png)

* 文章分类列表

  ![image-20251022093602477](./files/image-20251022093602477.png)

* 文章分类详情

  ![image-20251022095324677](./files/image-20251022095324677.png)

* 更新分类详情

  ![image-20251022100649460](./files/image-20251022100649460.png)

* 分组校验

  ![image-20251022102506868](./files/image-20251022102506868.png)

  * 如果没有定义分组，则默认属于Default分组



#### 文章管理接口

* 文章（Article）管理功能接口汇总：

  * 新增文章
  * 获取文章列表（条件分页）
  * 获取文章详情
  * 更新文章
  * 删除文章

* 新增文章

  ![image-20251022104025287](./files/image-20251022104025287.png)

* 自定义校验

  ![image-20251022110711391](./files/image-20251022110711391.png)

* 文章列表（条件分页）

  ![image-20251022141923002](./files/image-20251022141923002.png)



#### 文件上传

![image-20251022160002932](./files/image-20251022160002932.png)



#### 优化和部署

* redis登录优化

  ![image-20251023084939804](./files/image-20251023084939804.png)

* 项目部署

* 属性配置

  * 命令行指定属性（最高优先级）

  * 环境变量设置

  * application.yml批量设置

    ![image-20251023102057346](./files/image-20251023102057346.png)

  * 项目内的application.yml修改设置（最低优先级）

* 多环境开发Profile

  * 单yml分离

  ![image-20251023102638750](./files/image-20251023102638750.png)

  ![image-20251023102854202](./files/image-20251023102854202.png)

  * 多yml分离

    ![image-20251023103150792](./files/image-20251023103150792.png)

  * 分组配置

    ![image-20251023103229660](./files/image-20251023103229660-1761186750591-1.png)

  

  

---

### Vue 

* vue使用步骤

  ![image-20251023171509728](./files/image-20251023171509728.png)

#### 常用指令

![image-20251027091453287](./files/image-20251027091453287.png)

* v-for

  ![image-20251027091504606](./files/image-20251027091504606.png)

* v-bind

  ![image-20251027094258898](./files/image-20251027094258898.png)

  ![image-20251027094506172](./files/image-20251027094506172.png)

* v-if、v-show

  ![image-20251027095432066](./files/image-20251027095432066.png)

* v-model

  ![image-20251027105135649](./files/image-20251027105135649.png)

#### Vue生命周期（mounted）

![image-20251027105218245](./files/image-20251027105218245.png)

#### Axios

![image-20251027105422283](./files/image-20251027105422283.png)

​    ![image-20251027111055295](./files/image-20251027111055295.png)



---

#### vue项目工程

* vue项目结构

  ![image-20251028095647511](./files/image-20251028095647511.png)

* vue文件

  * vue单文件组件会将一个组件的逻辑（js）、模板（html）、样式（css）封装到同一文件.vue中

    ![image-20251028101148965](./files/image-20251028101148965.png)

* api风格

  ![image-20251028104217188](./files/image-20251028104217188.png)

* 函数封装

  ![image-20251028115613673](./files/image-20251028115613673.png)

* baseURL

  ![image-20251028115707724](./files/image-20251028115707724.png)

* vue拦截器

  * 在请求或响应被then或catch之前处理、

    ![image-20251028150330936](./files/image-20251028150330936.png)

---

#### Element Plus

* 复制官方文档的组件代码

![image-20251029091957672](./files/image-20251029091957672.png)

---

#### 路由（Router）

![image-20251109160508195](./files/image-20251109160508195.png)

#### 子路由

![image-20251109160423303](./files/image-20251109160423303.png)

---

#### Pinia状态管理

![image-20251109172953671](./files/image-20251109172953671.png)

* pinia持久化处理：pinia默认通过网页内存存储，刷新页面机会丢失数据

![image-20251109175249139](./files/image-20251109175249139.png)
