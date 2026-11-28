# 词纱 · Word Veil

> 给 DeepSeek Harness 加一层「词纱」：agent 回复里的考试词显示成英文，原中文仍留在会话记录里；旁边有自己的词本和间隔复习。

**状态：** `v1.2.0` 预览，`v1.0.0` 首个公开版。仅支持桌面版 DSH；无遥测。默认本地词纱不联网。语境精修默认开启，但 provider/model 未填写时不会调用模型；填写后才会使用你配置的 DSH 模型。

**语言：** 本文件为中文说明；English README: [`README.en.md`](README.en.md)。

## 功能

- **词汇量画像**：简单测 12 题、准确测 30 题，或直接填写/选学段。低于估算已知阈值的词不进入词纱，`look` 这类基础词默认不显示英文。
- **对话词纱**：默认保留中文，只在生词后加轻量英文注释（`注释/替换/悬停` 可切换）；代码、路径、命令、链接不处理。
- **语境选择**：本地候选义项 + 人工审核搭配（`看电影→watch`、`看书→read`、`看医生→see`）；本地拿不准就不猜。“语境精修”默认开启，但 provider/model 未填写时不会调用模型，顶栏会用红字和红点提醒；填写后才把当前句子和候选发给 DSH 已配置模型。
- **手动不熟与白名单**：点击词纱生词加入词本并让手动不熟等级 +1；重复点击颜色从琥珀→橙→红逐级加深。右键词纱单词可快速降低/重置不熟等级，或撤销最近一次「我学会了」。点「我学会了」后该词不再出现英文，可在词本重新显示。
- **本对话临时开关**：对话顶栏有临时开关，默认跟随总开关；可以只让当前对话显示词纱。
- **九级词包**：小学（PEP + Join In）、KET、PET、高考、四级、六级、考研、**雅思**、**托福**。雅思 6,294 词、托福 5,992 词；音标、词性和中文释义来自 ECDICT，词头来自公开词表/配套词表。释义有结构问题会标记为待复核并排除出词纱/测试/复习。
- **错误热力**：错误率、近期连错、lapses、retry 质量和手动不熟等级共同决定颜色；图例、悬浮卡和 `aria-label` 同时带文字状态。
- **单词本排序**：支持按到期时间、添加时间（新→旧/旧→新）、掌握程度（熟→生/生→熟）、易错程度（高→低/低→高）、手动不熟等级、最近复习和字母顺序；选择会保存在本机。
- **复习**：英→中/中→英、轻量/标准/冲刺/自定义每日档位、长期 60 天上限、笔记、JSON/Markdown 导出、本机备份和损坏恢复。
- **本地优先**：词本数据在 `~/.dsh/plugins-data/dsh-word-veil/`；自动收集默认关闭，只在本机运行。

## 词包来源与准确性

雅思、托福词包不是凭空生成的“官方词表”，而是从公开词表/配套词表取**词头**，再由 ECDICT 提供音标、词性和中文释义：

| 词包 | 词头来源 | 词数 | 核心层 |
|---|---|---:|---:|
| 雅思 | 新东方《雅思词汇 7000》配套词头 ∪ IELTS 3T 词头 | 6,294 | 1,800 |
| 托福 | 张红岩《托福词汇 词以类记》词头 ∪ TOEFL 3T 词头 | 5,992 | 1,800 |

- 雅思原始并集 6,319，剔除 25 个 ECDICT 无可用单字条目的词头；托福原始并集 5,995，剔除 3 个。
- 构建时会校验：每个词必须有中文释义；音标覆盖 ≥85%；词性覆盖 ≥90%；不允许重复词头。
- `sustainable`、`biodiversity`、`sediment`、`acclimatise` 等高频/高风险词在 `packs/definitions.json` 做了人工复核 override。
- 独立课程与计数参考：[雅思 21 天 6600 词](https://www.bilibili.com/video/av116645439735793)、[雅思词汇胜经 9000 词](https://www.bilibili.com/video/av824355832)、[托福词以类记（张红岩）](https://www.bilibili.com/video/av427161963)。这些是课程参考，不是数据源。
- 详细来源、B 站核对和 SHA-256 见 [`data/verified/README.md`](data/verified/README.md) 与 [`docs/DATA.md`](docs/DATA.md)。
- 不宣称与 Cambridge、ETS、雅思/托福官方或任何考试机构存在隶属关系；核心层按 ECDICT 词频补齐，不是官方真题顺序。

## 安装

### 在 DSH 里直接安装（GitHub）

在 DSH 左侧 **Plugins → Add plugin** 里粘贴：

```text
https://github.com/ndyzkd/dsh-word-veil
```

如果当前网络只能走 SSH/443，可改用：

```text
git+ssh://git@github.com/ndyzkd/dsh-word-veil.git
```

DSH 会把它当作 Git 安装源，读取仓库里的 `package.json` 和 `dsh.bundle`，然后安装/启用 bundle。安装后需要重启 DSH 让客户端模块加载。

如果 DSH 安装器报 `connection to github.com timed out`，用 GitHub 镜像的 tarball（不经过 Git host 探测）：

```text
https://ghfast.top/https://raw.githubusercontent.com/ndyzkd/dsh-word-veil/main/dist/dsh-word-veil-1.2.0.tgz
```

### 从 GitHub 源码（手动克隆）

```bash
git clone https://github.com/ndyzkd/dsh-word-veil.git
```

1. 在 DSH 打开 **Plugins > Add plugin**，选择克隆下来的目录。
2. **完全退出 DSH 再打开**（客户端模块在启动时扫描，只刷新页面不够）。
3. 从左侧栏打开 **词纱**，按引导选择词包和每日档位。

### 从 npm（`dsh-word-veil@1.2.0` 发布后）

在 DSH 插件管理器里安装 `dsh-word-veil`，然后完整重启 DSH。未实际发布前请用上面的源码安装；不要把这个 README 当成 npm 已发布的承诺。

## 环境

- 桌面版 DeepSeek Harness `0.2.2-rc.3` 或兼容版本。
- 运行期除 DSH 提供的 React 外无额外依赖。
- 构建/测试需要 Node.js 20+。

## 隐私

- 无遥测、分析或默认远端 API。
- **语境精修**：默认开启，但 **provider 和 model 都填写前不会调用模型**。填写后只把当前句子、中文词和候选英文发送给 DSH 已配置模型，不发送完整对话、词本、考试日期或路径；会产生 token 消耗。开启但未配置时，词纱顶栏会显示红字和红点。
- 自动收集默认关闭；开启后只读本机会话，保存单词和短上下文片段，不保存整条消息。
- 词本、收件箱、备份只在本机 DSH 数据目录。
- Host 路由只监听 loopback，拒绝非本机请求。
- 不要在 issue、截图或 PR 里放个人路径、API key、考试日期或词本导出。

## 数据与许可

- **代码**：MIT，见 [`LICENSE`](LICENSE) 和 [`NOTICE.md`](NOTICE.md)。
- **考试包**：ECDICT（MIT）提供音标、词性和中文；成员词头来自公开词表/配套词表，但这些词表的再分发条款尚未确认。雅思/托福词头来源与计数见 [`data/verified/README.md`](data/verified/README.md)；`packs/definitions.json` 只含少量人工复核的高风险词 override，显示文本仍来自源数据。发布或再分发词包前请阅读 [`docs/DATA.md`](docs/DATA.md)。
- 最保守的部署方式是只发布代码，用户在本地用自己有权使用的词表构建词包。
- 核心层按 ECDICT 词频补齐，不是官方大纲顺序；本项目与剑桥、任何中国考试机构、DeepSeek 均无隶属关系。

## 开发

```powershell
node tools/fetch-wordbank.mjs   # 构建期下载 ECDICT（约 66MB，一次）
node tools/build-packs.mjs      # 生成 packs/*.json + index + report
node tools/build-client.mjs     # 生成 lib/client.js
node tools/check.mjs            # 静态检查 + bundle 同步检查
npm test                        # Node 测试
```

仓库不包含用户数据、个人机器路径、个人截图或构建缓存。

## 限制

- 词纱是词/短语级注释，不是全文翻译。
- 只处理已启用词包和人工搭配表命中的词；本地语境证据不足时保持中文。
- 只处理已结束的 assistant 回复，流式生成中的文本不处理。
- 中文释义只来自源数据/人工 override；结构校验通过不等于逐条人工复核，`blocked` 词会被排除。
- 复制包含词纱的选区会带出英文；需要干净原文时请关闭词纱。
- 它是 DSH Chat assistant row 的显示层适配器；Chat DOM 大改版时可能需要更新适配。

## 链接

- [详细行为与设计](docs/DETAIL.md)
- [词包格式](docs/PACKS.md)
- [数据来源与计数](docs/DATA.md)
- [安全与隐私](SECURITY.md)
- [贡献指南](CONTRIBUTING.md)
- [更新日志](CHANGELOG.md)
