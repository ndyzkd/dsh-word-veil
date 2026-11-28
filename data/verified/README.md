# Verified exam headwords

这个目录只保存**词头清单**，用于核对和重建考试包；不保存词表原文件里的释义、音标或排版。

## 来源

- CET-4：`CET4_edited.txt`，来自
  [mahavivo/english-wordlists](https://github.com/mahavivo/english-wordlists)；
  该仓库说明它来自大学版四级大纲，原音标字体已修复。
- CET-6：同一仓库的 `CET6_edited.txt`（2016 年版全国大学英语四、六级考试大纲）。
  本目录的 `cet6.txt` 是 **CET-4 ∪ CET-6**，因为六级包含四级基础。
- 考研：同仓库 `NPEE_Wordlist.txt`。
- 小学：Qwerty Learner 的人教版 PEP 1–6 分册 + Cambridge Join In 小学词表并集，只保留单词头。
- KET：Cambridge KET / KET for Schools 官方词表
  [PDF](https://www.cambridgeenglish.org/images/23387-ket-schools-vocabulary-list.pdf)
  与小学词表并集；例句、PDF 行尾碎片（`n`、`v`、`nt`、`ts`）和多词短语已剔除。
- PET：Qwerty Learner 的 `pet-vacabulary-list-2024.json`
  ([来源](https://qwertylearner.cn/dicts/pet-vacabulary-list-2024.json))
  与 KET 并集，只保留词头。
- 高考：同仓库 `Highschool_edited.txt`。
- 雅思：Qwerty Learner 的
  [`IELTS_XDF_7000.json`](https://raw.githubusercontent.com/RealKai42/qwerty-learner/master/public/dicts/IELTS_XDF_7000.json)
  （新东方《雅思词汇 7000》配套词表）与
  [`IELTS_3_T.json`](https://raw.githubusercontent.com/RealKai42/qwerty-learner/master/public/dicts/IELTS_3_T.json)
  的词头并集。
- 托福：Qwerty Learner 的
  [`TOEFL_ZhangHongYan.json`](https://raw.githubusercontent.com/RealKai42/qwerty-learner/master/public/dicts/TOEFL_ZhangHongYan.json)
  （张红岩《托福词汇 词以类记》配套词表）与
  [`TOEFL_3_T.json`](https://raw.githubusercontent.com/RealKai42/qwerty-learner/master/public/dicts/TOEFL_3_T.json)
  的词头并集。

雅思、托福的独立课程/计数核对：

- Bilibili，[「21 天学完 6600 雅思单词」](https://www.bilibili.com/video/av116645439735793)
  —— 用于核对雅思词量级，不是数据源。
- Bilibili，[「雅思词汇胜经 9000 词」](https://www.bilibili.com/video/av824355832)
  —— 用于核对雅思进阶词量级，不是数据源。
- Bilibili，[「托福词以类记（张红岩）」](https://www.bilibili.com/video/av427161963)
  —— 对应托福词头书的课程参考，不是数据源。

## 计数

| 文件 | 单词头 | 说明 |
|---|---:|---|
| `primary.txt` | 1,230 | PEP + Join In，跳过短语 |
| `ket.txt` | 1,698 | 小学 ∪ Cambridge KET，跳过碎片/短语 |
| `pet.txt` | 2,223 | KET ∪ PET 2024，跳过短语 |
| `gaokao.txt` | 3,404 | 高中大纲词表，跳过短语 |
| `cet4.txt` | 4,535 | 无短语 |
| `cet6.txt` | 5,684（CET-4 ∪ CET-6） | 104 条短语 |
| `kaoyan.txt` | 5,385 | 4 条短语 |
| `ielts.txt` | 6,294 | 原始并集 6,319；25 个词头在 ECDICT 无可用单字条目，已剔除 |
| `toefl.txt` | 5,992 | 原始并集 5,995；3 个词头在 ECDICT 无可用单字条目，已剔除 |

应用词本只存**单词**，所以 `according to`、`air-conditioning`、`motor-racing` 等多词条目会被报告或剔除。
雅思被剔除的 25 个词头主要是 `country-folk`、`day-off`、`iCloud`、`WeChat`、`zpg`
等专名/连字符/无 ECDICT 单字行的条目；托福被剔除的是 `footbeat`、`officeholding`、
`planeroid`。这些词不进入教学词纱，避免用不可靠的临时释义凑数。

## 可复现性

`report.json` 记录每个已生成词头清单的 SHA-256 和源文件统计。词头清单已提交到仓库，
构建词包时不需要联网。

`mahavivo/english-wordlists` 仓库没有显式许可证；本目录只保留事实性词头并注明归属。
Qwerty Learner 代码仓库为 GPL-3.0；这里同样只保留事实性词头，不复制其例句或完整释义。
**公开发布前请再次复核这些词头的再分发条件。** Bilibili 链接只作为独立课程/计数参考，
不是数据来源。
