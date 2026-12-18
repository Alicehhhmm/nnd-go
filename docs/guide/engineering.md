# 模块、测试与项目组织

## Go Modules

Go Module 是 Go 项目的依赖管理和版本边界。使用 `go mod init` 初始化模块，依赖信息记录在 `go.mod` 和 `go.sum` 中。

```sh
go mod tidy
go list ./...
```

将 `go.mod`、`go.sum` 与源代码一并纳入版本控制。添加或移除依赖后运行 `go mod tidy`，并检查相关变更。

## 测试

Go 使用标准库 `testing` 编写测试。测试文件以 `_test.go` 结尾，测试函数通常以 `Test` 开头：

```go
func TestAdd(t *testing.T) {
	if got := Add(2, 3); got != 5 {
		t.Fatalf("Add(2, 3) = %d, want 5", got)
	}
}
```

运行测试：

```sh
go test ./...
```

优先为公开行为和关键边界条件编写测试。表驱动测试适合使用多组输入验证同一逻辑。

## 项目组织

从简单结构开始，按职责拆分包，避免过早建立复杂目录。每个包应有清晰、单一的用途；命令行程序通常放在 `cmd/` 下，供其他项目使用的包可放在模块根目录或职责明确的子目录中。

提交前可运行以下检查：

```sh
gofmt -w .
go vet ./...
go test ./...
```

根据项目的 Go 版本和工具链约定执行格式化，避免把无关文件改动混入提交。

