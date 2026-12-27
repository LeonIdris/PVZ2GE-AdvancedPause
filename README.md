# PVZ2GE 高级暂停

在普通关卡按 **空格** 冻结战斗时间，暂停期间可以选卡、种植和铲除。再按一次空格，游戏按暂停前的倍速继续。

[**下载 AdvancedPause-1.1.0.zip**](https://github.com/LeonIdris/PVZ2GE-AdvancedPause/releases/download/v1.1.0/AdvancedPause-1.1.0.zip) · [所有版本](https://github.com/LeonIdris/PVZ2GE-AdvancedPause/releases)

## 安装

已在 Windows 版 PvZ2 Gardendless 0.16.31 实测。需要 GP-Next 和 JS Modding。

1. 下载上方的模组 ZIP，保留压缩格式。GitHub 自动生成的 Source code 压缩包不能直接导入。
2. 在游戏中按 **F9** 打开 GP-Next，进入「设置 → 实验性功能 → JS Modding」，阅读风险提示后开启脚本。
3. 在模组管理页导入 ZIP，启用「高级暂停 · 空格」，按提示重启游戏。
4. 进入普通关卡，开战后按空格。僵尸应停止移动，原版暂停菜单保持关闭。

## 按键

| 按键 | 功能 |
| --- | --- |
| 空格 | 冻结战斗或恢复原倍速 |
| Esc | 打开或关闭原版暂停菜单 |
| F5 | 沙盒原版时间冻结键（默认设置） |

v1.1.0 已移除 F8 绑定。沙盒中也能用空格切换冻结状态。要恢复原版空格键行为，在 GP-Next 中禁用本模组并重启游戏。

## 实现与兼容性

模组通过 GP-Next 拦截战斗界面的空格按键，调用游戏自带的沙盒时间冻结功能。它不修改游戏可执行文件。更新游戏后，如果空格仍弹出菜单，请检查 JS Modding 和模组是否都已启用，以及其他模组是否占用了空格键。

[查看脚本](AdvancedPause/scripts/main.js) · [查看模组清单](AdvancedPause/pack.json) · [GP-Next 使用指南](https://pvzge.com/guide/mod/gp-next)
