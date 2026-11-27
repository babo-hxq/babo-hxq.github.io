---
title: 机器人复习
published: 2026-11-21
description: 机械臂、驱动与 PID 控制，以及机器人通信、感知和 ROS 系统的课程复习笔记。
category: 学习笔记
tags: [机器人]
lang: zh-CN
---

## 控制

### 机械臂
#### 空间运动形式
* 直角坐标模型

  ![image-20250520200237374](./files/image-20250520200237374.png)

  * 优点：结构简单，成本低
  * 缺点：不够灵活

* 柱坐标模型

	![image-20250520200439363](./files/image-20250520200439363.png)

    * 优点：结构简单，占用空间小，运动辐射范围大
    
    * 缺点：灵活度有局限性

  


* 球坐标模型

    ![image-20250520200737497](./files/image-20250520200737497.png)
	* 优点：灵活性高，动作范围大

#### 机械臂的驱动方式

* 电气驱动：一般采用伺服电机，控制精度高，反应灵敏，智慧化程度高，能耗小（一般用于轻载或中载场合）
* 液压驱动：电机+液压泵，结构更复杂，智慧化程度低，动作迟缓，能耗高。可实现大功率大转矩输出（用于重载场合）
* 气压驱动：电机+气泵，结构也比较复杂，智慧化程度一般，动作迅速，能耗一般。（用于抓取动作、轻载场合）



#### 机械臂组成

![image-20250520201458502](./files/image-20250520201458502.png)

* 1-手部；2-腕部；3-臂部；4-立柱；5-机座

* 手部：

  ![image-20250520201841655](./files/image-20250520201841655.png)  ![image-20250520201855010](./files/image-20250520201855010.png)


* 腕部：单自由度、二自由度、三自由度
* 立柱：手臂升降、旋转
* 机座：移动、非移动式



### 行走结构

![image-20250520202522864](./files/image-20250520202522864.png)

#### 轮履式

* 差动轮

![image-20250520202935011](./files/image-20250520202935011.png)

![image-20250520202943564](./files/image-20250520202943564-1747744184619-1.png)



* 轮式优点：运动速度快、能耗低、结构简单、空间容易
* 缺点：环境适应性差，一般用于平坦无阻环境



* 履带式：

![image-20250520203156436](./files/image-20250520203156436.png)

* 同步履带

  ![image-20250520203259664](./files/image-20250520203259664.png)

  * 优点：设计简单，效率高
  * 缺点：应用灵活性差

* 活节履带

  ![image-20250520203404439](./files/image-20250520203404439.png)

  * 优点：有较好的灵活性
  * 缺点：连杆处受力不均容易损坏；噪音大

* 履带式优点：行走稳定性好、越野能力地面适应力强

* 缺点：结构复杂，质量大；能耗大、行动缓慢



#### 足式结构

* 优势：适应力强、主动隔振能力、自恢复平稳性、能耗低

* 两足、四足、六足

* 二步态、三步态、六步态

  ![image-20250520203848348](./files/image-20250520203848348.png)

  ![image-20250520203858644](./files/image-20250520203858644-1747744739433-3.png)

  

![image-20250520203909361](./files/image-20250520203909361.png)

| 类型 |                      特点                      |
| :--: | :--------------------------------------------: |
| 轮式 | 适合平坦瑞安，能够高速移动。易打滑，灵活性不高 |
| 履带 |   适应松软地形，运动平稳。无法应对高落差地形   |
| 足式 |  几乎可应对各种地形。行进速度较低，控制较复杂  |



### 驱动电机

* 电机要求：可控性高、精度高、可靠性高、响应迅速、环境适应性强

#### 伺服电机

* 转速、转向与电压、相位相关

* 直流伺服电机

  ![image-20250520205542814](./files/image-20250520205542814-1747897813929-1.png)

  

#### 直流电机

* 有刷/无刷：用晶体管替代换向器

#### 步进电机

* 通过脉冲个数控制角位移量（转过角度）

* 控制脉冲频率来控制速度和加速度

* 特点：惯量低、精度高、控制简单




### 驱动控制

#### 速度控制

![image-20250522151109700](./files/image-20250522151109700.png)

#### 位置控制

![image-20250522151130114](./files/image-20250522151130114.png)

#### PID控制策略

![image-20250522151337225](./files/image-20250522151337225.png)

* PID的特点：
  * 结构简单、易实现
  * 结构和参数不能完全掌握得不到精确模型时适用



---

## 通信系统

* 基本模型

![image-20250525152012038](./files/image-20250525152012038.png)

![image-20250525152040716](./files/image-20250525152040716.png)

* 接入功能模块：

	* 将语言、图像或数据进行数字化后变为适合传输的信号
* 传输功能模块：
  * 接入信号进行信道编码和调制

* 控制功能模块：
  * 由信令网、交换设备、路由等组成。运营计费和数据保密

* 应用功能模块：
  * 为运行商提供视频、语音、娱乐业务支持




#### 机器人通信方式

![image-20250525152518556](./files/image-20250525152518556.png)







---

## 感知

### 感知测量

#### 应变效应（力觉）

* 导体或半导体材料在外力作用下产生机械形变时，其电阻值发生相应变化
* 压阻效应：单晶半导体材料沿某一轴向受到外力作用时，其电阻率发生变化的现象

#### 距离感知

* 声呐测距

  ![image-20250522214403649](./files/image-20250522214403649.png)

* 红外测距

  ![image-20250522214432351](./files/image-20250522214432351.png)

* 激光扫描（三角法、相位法）

#### 旋转位移测量、航向姿态测量

* 霍尔效应

  ![image-20250522214620375](./files/image-20250522214620375.png)

* 角速度陀螺仪

  ![image-20250522214842972](./files/image-20250522214842972-1747921724319-1.png)

#### 语音感知

![image-20250522214945267](./files/image-20250522214945267.png)

* 语音基本参数：声腔、响度、音高、基音周期



### 多传感器数据融合

* 原理：充分利用多传感器资源，将多个传感器在空间和时间上的冗余、互补信息依据某种算法进行融合，获得对被测对象的一致性解释或描述。再由辅助系统进行环境判定、形成高层综合决策

![image-20250522215229545](./files/image-20250522215229545.png)

* 多传感器数据融合可以对不同类型数据和信息在不同层次融合。





---

## ROS系统

#### ROS工程架构

![image-20250523114138587](./files/image-20250523114138587.png)



* 工程创建、编译、运行

  ```
  mkdir -p ~/myrobot_ws/src/
  cd ~/myrobot_ws/src/
  catkin_create_pkg mypkg roscpp std_msgs
  rosrun mypkg my_node
  
  CMakeList.txt
  add_executable(my_node src/my_node.cpp)
  target_link_libraries(my_node ${catkin_LIBRARIES})
  ```

### 通信模式

![image-20250523120538235](./files/image-20250523120538235.png)

#### P/S模式

* topic话题、pyload载荷（message）
* broker消息代理（ROS Master 结点管理器）

* `publisher.cpp`

    ```cpp
    #include <ros/ros.h>
    #include <std_msgs/String.h>
    int main(int argc, char *argv[]){
        ros::init(argc, argv, “spdsensor_node”); //初始化节点spdsensor_node
        ros::NodeHandle n;		//创建节点句柄,用于节点资源的使用和管理
        ros::Publisher pub = n.advertise<std_msgs::String>(“speed”, 10); //创建发布者,主题为speed,队列长度为10
        ros::Rate pub_rate(2);		//Rate类型变量用于设置循环频率,单位Hz
        while (ros::ok()){		//如发生异常,ros::ok()返回false,跳出循环
                    //异常包括:1.Ctrl+C; 2.被另外同名节点踢下线 3.节点调用了
                    //关闭函数ros::shutdown() 4.所有ros::NodeHandle句柄都被销毁
            std_msgs::String msg;	//创建std_msgs::String类型的消息
            msg.data = “10 m/s”;	//向该消息的data字段填入要发送的具体内容
            pub.publish(msg);		//调用发布者的publish()函数实现发布
            ros::spinOnce();		//处理节点订阅话题时的回调函数,该节点仅发布,故此处可有可无
            pub_rate.sleep();		//以pub_rate对象所设定的频率调用其sleep()函数实现延时
        }
        return 0;
    }
    ```

* `subscriber.cpp`

  ```cpp
  #include <ros/ros.h>
  #include <std_msgs/String.h>
  void spdCallback(std_msgs::String msg){     //回调函数
      ROS_INFO("Receiving speed: %s", msg.data.c_str());
  }
  void distCallback(std_msgs::String msg){    //回调函数
      ROS_WARN("Receiving distance: %s", msg.data.c_str());
  }
  int main(int argc, char *argv[]){
      ros::init(argc, argv, "motordrv_node");
      ros::NodeHandle n;
      ros::Subscriber sub_spd = n.subscribe("speed",10,&spdCallback); //创建订阅者,主题为speed,队列长度10, 收到该主题消息后触发回调函数spdCallback
      ros::Subscriber sub_dist = n.subscribe("range",10,&distCallback);
      ros::spin();    //原地循环等待回调函数,类似while(1). 此函数在ros::ok()返回false时退出
      return 0;
  }
  ```

* `.launch`

  ```xml
  <launch>
      <node pkg="topicdemo_pub" type="spdsensor_node" name="spdsensor_node"/>
      <node pkg="topicdemo_pub" type="distsensor_node" name="distsensor_node"/>
      <node pkg="topicdemo_sub" type="motordrv_node" name="motordrv_node" />
  </launch>
  ```

#### 服务模式

* 服务模式的通信是基于**请求-响应**的，是一种应答机制。也即：一个节点Client向另一个节点Server发送请求，节点Server接收处理请求并产生响应结果返回给节点Client。（**未接收到响应前，Client一直处于阻塞状态**）

#### Action模式

* Action模式的通信与服务式通信类似，也是一种请求-响应机制的通信。但**Action-Client发出请求后并不会阻塞**

#### 参数服务器

* 参数服务器在ROS中主要用于实现不同节点之间的数据共享。参数服务器相当于是独立于所有节点的一个公共容器，可以将数据存储在该容器中，被不同的节点调用，当然不同的节点也可以往其中存储数据。**参数服务器模式，一般适用于存在数据共享的应用场景，类似于全局变量。**

### 机器人控制

为什么引入这么多坐标系？

例1：设计机械臂的运动时，不会考虑其所处的世界坐标系，通常以其自身坐标系(例如base_footprint)为准

但设计完成后，机器人运动时，如需要研究其机械臂运动对机器人通过性的影响，则必须对相关坐标系进行变换和融合

例2：激光传感器不一定安装在base_footprint的原点，在远距离测量时，可认为其位于原点；但精细测量时，则需考虑其自身坐标系与base_footprint间的变换

#### 坐标系

* 笛卡尔坐标系（x，y，z），欧拉角（roll，pitch，yaw）分别表示以三个轴为转轴的转角，欧拉角常转为四元数描述
* 线性坐标（直角坐标系），旋转角坐标（右手螺旋，拇指为转轴，四指为方向）

#### 激光雷达

* 消息数据类型`sensor_msgs/LaserScan`，话题`/scan`
* 激光雷达发布的消息包内包含angle_min\angle_max的起始和终止角度；ranges数组中存储扫描的距离数据

#### IMU（惯性测量单元）

* 消息数据类型`sensor_msgs/Imu`，话题：`/imu/data`
* 消息数据包括orientation、angular_velocity、linear_acceleration
* IMU用于物体运动状态和姿态的测量

### SLAM

#### 地图概念

* ROS导航软件包中的map_server节点，在话题`/map`中发布的`nav_msgs::OccupancyGrid`类型数据
* map保存，运行`rosrun map_server map_saver -f mymap`指令，保存地图

#### 建图

* HectorMapping无需里程计，广泛应用在各种无人地面机器人、无人水面载具、手持式建图设备中。

  ![image-20250523170042107](./files/image-20250523170042107.png)

* Gmapping是一种相比hector_mapping更加高效的建图模块，可以解决hector_mapping算法中由于环境特征丢失而无法工作的缺点。

  * `laser--->base_link--->odom`

  ![image-20250523170056479](./files/image-20250523170056479.png)

### 导航

![image-20250523171118569](./files/image-20250523171118569.png)

* 地图 --- 代价地图（根据地形数据） --- 全局规划器 --- 局部代价地图（激光雷达等传感器数据） --- 局部规划器 --- 移动决策控制

#### AMCL

* Adaptive Monte Carlo Localization，自适应蒙特卡洛定位，是一种二维机器人概率定位算法

#### 代价地图

* 代价的含义是机器人在地图中移动需要付出“代价”。

#### 坐标导航和航点导航

![image-20250523172216528](./files/image-20250523172216528.png)

![image-20250523172235861](./files/image-20250523172235861.png)
