// THIS FILE IS MANAGED BY CURSOR AGENT
const fs = require("node:fs");
const path = require("node:path");

const workflow = {
  role: "frontend-engineer",
  project: "profile-card",
  output: "skills.md",
  stages: [
    {
      id: "requirement",
      name: "需求",
      input: ["业务目标", "用户场景", "验收标准"],
      example: {
        goal: "在个人主页展示一张可复用的技能卡片",
        userStory: "作为访问者，我可以快速看到作者的技术栈和联系方式",
        acceptance: [
          "展示头像、昵称、技能列表、联系方式",
          "移动端宽度 375px 不横向滚动",
          "技能数据可以由 JS 配置驱动",
        ],
      },
      output: "requirement.json",
    },
    {
      id: "design",
      name: "设计稿",
      input: ["Figma 链接", "视觉规范", "交互说明"],
      example: {
        figma: "https://figma.example.com/file/profile-card",
        tokens: {
          colorPrimary: "#1677ff",
          radiusCard: "16px",
          spacingBase: "8px",
        },
        interactions: ["hover 时卡片阴影增强", "点击联系方式复制内容"],
      },
      output: "design-tokens.json",
    },
    {
      id: "spec_plan",
      name: "Spec 与 Plan",
      input: ["组件边界", "数据结构", "任务拆分"],
      example: {
        component: "ProfileCard",
        props: {
          avatar: "string",
          nickname: "string",
          skills: "Array<{ name: string; level: 'basic' | 'good' | 'expert' }>",
          contacts: "Array<{ type: string; value: string }>",
        },
        plan: [
          "创建 ProfileCard 数据模型",
          "实现 ProfileCard 渲染函数",
          "补齐响应式样式",
          "添加复制联系方式交互",
          "编写基础用例与人工 review 清单",
        ],
      },
      output: "spec-plan.md",
    },
    {
      id: "exec",
      name: "Exec",
      input: ["任务列表", "分支", "提交记录"],
      example: {
        branch: "feature/profile-card",
        commands: [
          "npm run lint",
          "npm run test",
          "npm run build",
        ],
        commits: [
          "feat: add profile card model",
          "feat: render profile card",
          "test: cover profile card behavior",
        ],
      },
      output: "pull-request",
    },
    {
      id: "review",
      name: "Review",
      input: ["自测结果", "代码审查", "发布回归"],
      example: {
        checklist: [
          "需求验收标准全部通过",
          "设计稿关键间距与颜色一致",
          "无 console/debugger",
          "lint/test/build 均通过",
          "PR 描述包含截图或录屏",
        ],
        decision: "ready-for-review",
      },
      output: "review-report.md",
    },
  ],
};

function assertWorkflowShape(value) {
  const stageIds = value.stages.map((stage) => stage.id);
  const requiredStageIds = ["requirement", "design", "spec_plan", "exec", "review"];
  const missingStageIds = requiredStageIds.filter((id) => !stageIds.includes(id));

  if (missingStageIds.length > 0) {
    throw new Error(`workflow missing stages: ${missingStageIds.join(", ")}`);
  }

  value.stages.forEach((stage) => {
    if (!stage.input.length || !stage.output || !stage.example) {
      throw new Error(`stage invalid: ${stage.id}`);
    }
  });
}

function createStepLine(stage, index) {
  const inputs = stage.input.map((item) => `\`${item}\``).join(" + ");
  const example = JSON.stringify(stage.example, null, 2);

  return [
    `## ${index + 1}. ${stage.name}`,
    "",
    `- stage: \`${stage.id}\``,
    `- input: ${inputs}`,
    `- output: \`${stage.output}\``,
    "- example:",
    "",
    "```js",
    `const ${stage.id} = ${example};`,
    "```",
  ].join("\n");
}

function createSkillsMarkdown(value) {
  assertWorkflowShape(value);

  return [
    "// THIS FILE IS MANAGED BY CURSOR AGENT",
    "# Frontend Workflow",
    "",
    "```js",
    `const workflowName = "${value.role}:${value.project}";`,
    "```",
    "",
    ...value.stages.map(createStepLine),
    "",
    "```js",
    "const nextAction = workflow.stages",
    "  .map((stage) => `${stage.id} -> ${stage.output}`)",
    "  .join(\"\\n\");",
    "```",
    "// THIS FILE IS MANAGED BY CURSOR AGENT",
  ].join("\n");
}

function writeWorkflowArtifact(value) {
  const outputPath = path.join(process.cwd(), value.output);
  fs.writeFileSync(outputPath, createSkillsMarkdown(value), "utf8");
  return outputPath;
}

if (require.main === module) {
  const outputPath = writeWorkflowArtifact(workflow);
  console.log(`created ${path.relative(process.cwd(), outputPath)}`);
}

module.exports = {
  workflow,
  createSkillsMarkdown,
  writeWorkflowArtifact,
};
// THIS FILE IS MANAGED BY CURSOR AGENT
