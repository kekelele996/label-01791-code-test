# 箭箭剑 - 架构设计文档

## 概述

本项目采用模块化架构，将游戏逻辑拆分为多个独立的管理器和渲染器，以提高代码可维护性和可扩展性。

## 核心架构

```
┌─────────────────────────────────────────────────────────────┐
│                        GameEngine                            │
│  (游戏主控制器 - 协调各模块、管理游戏状态和主循环)            │
└─────────────────────────────────────────────────────────────┘
         │              │              │              │
         ▼              ▼              ▼              ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│InputManager │ │EntityManager│ │CollisionMgr │ │GameRenderer │
│  (输入处理)  │ │ (实体管理)  │ │ (碰撞检测)  │ │ (渲染协调)  │
└─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘
                                                       │
                      ┌────────────────────────────────┼────────────────────────────────┐
                      ▼                                ▼                                ▼
              ┌───────────────┐              ┌───────────────┐              ┌───────────────┐
              │BackgroundRdr  │              │ EntityRdr     │              │   UIRdr       │
              │ (背景/道路)    │              │ (实体渲染)    │              │ (HUD/文字)    │
              └───────────────┘              └───────────────┘              └───────────────┘
```

## 模块职责

### GameEngine (游戏引擎)
- 游戏主循环控制
- 状态管理 (MENU, PLAYING, PAUSED, GAME_OVER, VICTORY)
- 关卡进度管理
- 协调各管理器工作
- 回调事件分发

### InputManager (输入管理器)
- 键盘输入处理 (A/D, ←/→)
- 鼠标/触屏输入处理
- 输入状态维护

### EntityManager (实体管理器)
- 玩家状态管理
- 敌人生成与更新
- 箭矢、飞剑、宠物管理
- 升级道具管理

### CollisionManager (碰撞管理器)
- 箭矢-敌人碰撞
- 箭矢-道具碰撞
- 飞剑-敌人碰撞
- 玩家-敌人碰撞
- 玩家-道具碰撞
- 伤害数字管理

### GameRenderer (渲染协调器)
- 协调子渲染器
- 统一渲染接口

### 子渲染器
- **BackgroundRenderer**: 背景、道路渲染
- **EntityRenderer**: 玩家、敌人、箭矢、飞剑、宠物、道具渲染
- **UIRenderer**: HUD、伤害数字、血条渲染

## 辅助模块

### Logger (日志系统)
- 分级日志 (DEBUG, INFO, WARN, ERROR)
- 日志记录与查询
- 开发调试支持

### ErrorHandler (错误处理)
- 统一错误处理
- 错误码定义
- 可恢复/不可恢复错误区分

### SpriteRenderer (精灵渲染器)
- 像素风格精灵绘制
- 各类实体外观定义

## 数据流

```
用户输入 → InputManager → GameEngine.update()
                              │
                              ├─→ EntityManager.update*()
                              │
                              ├─→ CollisionManager.check*()
                              │
                              └─→ GameRenderer.render*()
                                        │
                                        └─→ 子渲染器 → Canvas
```

## 状态机

```
    ┌──────────────────────────────────────────┐
    │                                          │
    ▼                                          │
  MENU ──startGame()──→ PLAYING ──gameOver()──→ GAME_OVER
                          │  ▲                      │
                   pause()│  │resume()              │
                          ▼  │                      │
                        PAUSED                      │
                          │                         │
                          └─────────────────────────┘
                                                    │
  PLAYING ──victory()──→ VICTORY ──────────────────┘
```

## 文件结构

```
frontend-game/src/game/
├── GameEngine.ts        # 游戏主引擎
├── InputManager.ts      # 输入管理
├── EntityManager.ts     # 实体管理
├── CollisionManager.ts  # 碰撞检测
├── GameRenderer.ts      # 渲染协调
├── SpriteRenderer.ts    # 精灵绘制
├── Logger.ts            # 日志系统
├── ErrorHandler.ts      # 错误处理
├── AssetManager.ts      # 资源管理
└── renderers/
    ├── index.ts
    ├── BackgroundRenderer.ts
    ├── EntityRenderer.ts
    └── UIRenderer.ts
```
