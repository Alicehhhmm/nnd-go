# 并发编程

Go 通过 goroutine 和 channel 提供了轻量的并发编程机制。并发描述多个任务在一段时间内交错推进；并行则表示任务在多个处理器上同时执行。

## Goroutine

使用 `go` 关键字启动函数调用：

```go
go process()
```

goroutine 的退出不会自动等待其他 goroutine。程序需要使用 channel、`sync.WaitGroup` 等机制协调任务的完成。

## Channel

Channel 用于在 goroutine 之间传递值。无缓冲 channel 的发送和接收需要彼此配合；有缓冲 channel 则可以在缓冲区未满或未空时进行收发。

```go
package main

import "fmt"

func main() {
	results := make(chan string)
	go func() {
		results <- "done"
	}()
	result := <-results
	fmt.Println(result)
}
```

明确由谁关闭 channel。通常由发送方在不再发送时关闭；从已关闭的 channel 接收会立即返回元素类型的零值。

## 同步与取消

- 使用 `sync.WaitGroup` 等待一组 goroutine 完成。
- 使用 `sync.Mutex` 保护共享可变状态。
- 使用 `context.Context` 传递取消信号、截止时间和请求范围内的数据。
- 对并发代码运行 `go test -race ./...`，帮助发现数据竞争。

并发代码应明确任务生命周期、错误传递方式和共享数据所有权。不要仅为了“使用 goroutine”而引入并发。

