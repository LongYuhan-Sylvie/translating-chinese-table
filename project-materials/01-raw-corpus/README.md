# 中国菜名中英翻译候选语料

## 来源

`pythonik/Menu-Translation-Automation` 的公开数据文件 `data.txt`：

- 仓库：https://github.com/pythonik/Menu-Translation-Automation
- 原始数据：https://raw.githubusercontent.com/pythonik/Menu-Translation-Automation/master/data.txt
- 核实日期：2026-11-29
- 原始仓库创建时间：2015-05-18

解析时只保留同时含中文菜名和拉丁字母英文译名的配对，并删除完全重复的中文名
与英文译名组合。共得到 **2,922 条有效候选配对**。

## 文件

- `chinese-menu-candidates-full.csv`：全部 2,922 条候选记录。
- `chinese-menu-candidates-random-600.csv`：从全部记录中使用固定随机种子
  `20261129` 抽取的 600 条记录，为达到项目 500 条最低要求预留余量。

抽样前筛选条件：

1. `source_text` 含中文字符。
2. `target_text` 含拉丁字母。
3. 中文菜名长度不超过 30 个字符。
4. 中文名与英文名均非空。
5. 删除完全相同的中文名与英文译名组合。

## 数据状态

这是**候选语料，不是可直接提交的最终语料库**。目前尚未完成：

- 直译、意译、音译、混合策略标注。
- 每条记录的来源级人工核验。
- 50 条必做的 `human_checked = yes` 抽查。

`source` 字段已保留原数据文件的行号，可用于追溯每条候选记录。

