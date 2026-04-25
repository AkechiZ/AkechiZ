// THIS FILE IS MANAGED BY CURSOR AGENT
# Frontend Workflow

```js
const workflowName = "frontend-engineer:profile-card";
```

## 1. 需求

- stage: `requirement`
- input: `业务目标` + `用户场景` + `验收标准`
- output: `requirement.json`
- example:

```js
const requirement = {
  "goal": "在个人主页展示一张可复用的技能卡片",
  "userStory": "作为访问者，我可以快速看到作者的技术栈和联系方式",
  "acceptance": [
    "展示头像、昵称、技能列表、联系方式",
    "移动端宽度 375px 不横向滚动",
    "技能数据可以由 JS 配置驱动"
  ]
};
```
## 2. 设计稿

- stage: `design`
- input: `Figma 链接` + `视觉规范` + `交互说明`
- output: `design-tokens.json`
- example:

```js
const design = {
  "figma": "https://figma.example.com/file/profile-card",
  "tokens": {
    "colorPrimary": "#1677ff",
    "radiusCard": "16px",
    "spacingBase": "8px"
  },
  "interactions": [
    "hover 时卡片阴影增强",
    "点击联系方式复制内容"
  ]
};
```
## 3. Spec 与 Plan

- stage: `spec_plan`
- input: `组件边界` + `数据结构` + `任务拆分`
- output: `spec-plan.md`
- example:

```js
const spec_plan = {
  "component": "ProfileCard",
  "props": {
    "avatar": "string",
    "nickname": "string",
    "skills": "Array<{ name: string; level: 'basic' | 'good' | 'expert' }>",
    "contacts": "Array<{ type: string; value: string }>"
  },
  "plan": [
    "创建 ProfileCard 数据模型",
    "实现 ProfileCard 渲染函数",
    "补齐响应式样式",
    "添加复制联系方式交互",
    "编写基础用例与人工 review 清单"
  ]
};
```
## 4. Exec

- stage: `exec`
- input: `任务列表` + `分支` + `提交记录`
- output: `pull-request`
- example:

```js
const exec = {
  "branch": "feature/profile-card",
  "commands": [
    "npm run lint",
    "npm run test",
    "npm run build"
  ],
  "commits": [
    "feat: add profile card model",
    "feat: render profile card",
    "test: cover profile card behavior"
  ]
};
```
## 5. Review

- stage: `review`
- input: `自测结果` + `代码审查` + `发布回归`
- output: `review-report.md`
- example:

```js
const review = {
  "checklist": [
    "需求验收标准全部通过",
    "设计稿关键间距与颜色一致",
    "无 console/debugger",
    "lint/test/build 均通过",
    "PR 描述包含截图或录屏"
  ],
  "decision": "ready-for-review"
};
```

```js
const nextAction = workflow.stages
  .map((stage) => `${stage.id} -> ${stage.output}`)
  .join("\n");
```
// THIS FILE IS MANAGED BY CURSOR AGENT