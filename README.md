# dsh-backup：DeepSeek Harness 备份、恢复与换机迁移

**升级 DeepSeek Harness（DSH）、换电脑或误删会话？先备份本地会话、设置和技能，再预览恢复。**

![dsh-backup](docs/assets/backup-header.svg)

**本地 fork `@denebwang/dsh-backup` 仅面向 DSH `^0.4.0-rc.1`。** 首次启动 0.4 前请停机，独立备份工作区、计划与会话；启动后的版本变化快照不能用于保证降级。见 [fork 说明](FORK.md)。以下在线资源属于上游。

[在线指南](https://xiaoyuyu6420.github.io/dsh-backup/) · [English](README.en.md) · [兼容性](docs/compatibility.md) · [更新记录](docs/CHANGELOG.md) · [报告问题](https://github.com/xiaoyuyu6420/dsh-backup/issues)

## 先备份一次

在兼容宿主中选择本地构建的插件包，不要同时加载上游插件和本 fork。上游 npm 版不含这里的配置变更触发、稳定基线和系统任务。

重启 DSH，打开 **插件 → dsh-backup → 立即备份**，或输入 `/backup`。默认目录在 **桌面 → DSH Backups**。

备份范围仅限 DSH 数据目录内的会话、配置与技能；数据目录外的共享技能和项目技能请另行备份。

仍在 DSH 0.3 上时请保留原兼容版，不要绕过版本检查安装此构建。

## 出问题时怎么做

| 遇到的事 | 下一步 |
| :--- | :--- |
| **误删会话，想恢复** | 用 `/backup list` 找到文件名，再运行 `/backup restore <归档名> --dry-run`。确认后恢复同一份，重启 DSH，打开一条会话检查。 |
| **不知道备份还能不能用** | 点「校验」或用 **/backup verify latest**。校验只能证明归档没变；要确认会话能打开，需要在隔离环境里试恢复。 |
| **DSH 已经打不开** | 打开备份目录，双击「点我恢复」，或用 Node.js 运行 **rescue.mjs**。不需要启动 DSH。 |
| **要换电脑** | 带走归档和配套文件，在新机上先预览再恢复。默认只脱敏已识别的凭据路径；如果改过脱敏规则或单独备份凭据，先检查归档里有什么，再分享或同步。 |

想定时备份？输入 **/backup auto 12**，每 12 小时跑一次。

## 按问题找教程

[DSH 升级前怎么备份](https://xiaoyuyu6420.github.io/dsh-backup/backup-before-upgrade/) · [DSH 换机怎么迁移](https://xiaoyuyu6420.github.io/dsh-backup/move-dsh-to-new-computer/) · [DSH 打不开怎么恢复](https://xiaoyuyu6420.github.io/dsh-backup/restore-dsh-when-it-wont-start/)

## 中文界面

![中文控制台：最近备份、归档校验和恢复入口](docs/assets/backup-overview-zh.png)

[安装与升级](docs/INSTALL.md) · [配置与命令](docs/advanced.zh.md) · [故障排查](docs/troubleshooting.zh.md) · [开发与发布](CONTRIBUTING.md) · [MIT](LICENSE)
