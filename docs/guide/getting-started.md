# 环境与第一个程序

## 安装 Go

从 [Go 官方下载页面](https://go.dev/dl/) 获取适合当前操作系统的安装包，并按照对应平台的说明完成安装。安装后打开终端，确认 Go 命令可用：

```sh
go version
```

建议使用受支持的 Go 稳定版本，并定期更新工具链。

## 创建并运行程序

创建项目目录，在其中初始化模块：

```sh
mkdir hello
cd hello
go mod init example.com/hello
```

在目录中创建 `main.go`：

```go
package main

import "fmt"

func main() {
	fmt.Println("Hello, Go!")
}
```

运行程序：

```sh
go run .
```

`package main` 表示这是一个可执行程序，`main` 函数是程序入口。`go mod init` 创建 `go.mod`，用于声明模块路径和管理依赖。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `go version` | 查看 Go 工具链版本 |
| `go run .` | 编译并运行当前模块 |
| `go build ./...` | 编译模块中的包 |
| `go fmt ./...` | 格式化 Go 源文件 |
| `go test ./...` | 运行模块中的测试 |

