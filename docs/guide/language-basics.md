# 语法与核心类型

Go 的语法刻意保持简洁，格式化规则由 `gofmt` 统一处理。下面按基础概念整理学习顺序。

## 声明与基本类型

常见基本类型包括布尔值、字符串、整数、浮点数和复数。使用 `var` 声明变量，也可以在函数内部使用短变量声明：

```go
var count int = 3
message := "hello"
```

Go 支持类型推断，但变量仍具有静态类型。零值是变量未显式初始化时的默认值，例如整数为 `0`、布尔值为 `false`、字符串为 `""`。

## 集合类型

- 数组长度固定，长度属于数组类型的一部分。
- 切片是对底层数组的视图，常用于表示可变长度序列。
- Map 保存键值对；读取不存在的键会得到元素类型的零值，也可用第二个返回值检查键是否存在。

```go
package main

import "fmt"

func main() {
	names := []string{"Ada", "Lin"}
	ages := map[string]int{"Ada": 36}
	age, ok := ages["Ada"]
	fmt.Println(names, age, ok)
}
```

## 流程控制与函数

Go 使用 `if`、`switch` 和 `for` 控制流程；`for` 是 Go 唯一的循环关键字。函数可以返回多个值，常用于显式返回结果和错误：

```go
func divide(a, b int) (int, error) {
	if b == 0 {
		return 0, fmt.Errorf("除数不能为零")
	}
	return a / b, nil
}
```

使用 `fmt.Errorf` 前需要导入 `fmt` 包。调用可能失败的函数时，应检查并处理返回的 `error`，不要忽略错误。

## 结构体、方法与接口

结构体用于组合字段；方法是在接收者上定义的函数。接口描述一组方法，类型只要实现这些方法，就满足对应接口，无需显式声明。

```go
type Stringer interface {
	String() string
}
```

理解值和指针接收者的区别后，可继续学习接口组合、泛型以及 Go 的错误处理约定。

