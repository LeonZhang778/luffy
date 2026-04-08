# luffy

## 介绍

luffy前后台，一键docker-compose部署,安全方便

## 软件架构

前端Vue，后端django+drf

## 安装教程

### 1 新的centos机器，安装docker和docker-compost

```python
# 1 linux 安装--》centos为例
##  1.1 配置仓库
sudo dnf config-manager --add-repo http://mirrors.aliyun.com/docker-ce/linux/centos/docker-ce.repo 
## 1.2安装docker 和docker-compose
sudo dnf install docker-ce docker-ce-cli containerd.io docker-compose-plugin -y 

########## docker装好了########
## 1.3 查看docker版本【可以不运行】
docker --version
# Docker version 29.1.3, build f52814d

## 1.4 查看docker运行状态：现在没运行
systemctl status docker 

# 1.5 启动docker：启动了后，才能运行dify
systemctl start docker 
```



### 2 下载代码并启动

```python
# 下载git
yum install git -y
# 下载代码
git clone https://gitee.com/LeonZhang/luffy.git
# 进入目录
cd luffy
# 运行
docker-compose up
```



### 3 导入测试数据

```python
# 把luffy下luffy_api下的luffy.sql导入luffy库
# 使用navicate远程链接云服务器
用户名：luffy
密码：Luffy123?
```


