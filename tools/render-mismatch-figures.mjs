// Typeset the four diagnostic figures used by the site and the bilingual Word report.
// Run with Node, @napi-rs/canvas and Microsoft YaHei or Noto Sans CJK SC available.
// This optional authoring dependency is independent of the Vite build.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";

const { createCanvas, GlobalFonts } = createRequire(import.meta.url)("@napi-rs/canvas");
const family = ["Microsoft YaHei", "Noto Sans CJK SC"].find(
  f => GlobalFonts.families.some(item => item.family === f),
);
if (!family) throw new Error("Install Microsoft YaHei or Noto Sans CJK SC to typeset Chinese.");
const navy = "#102d49", ink = "#162e44", muted = "#415b70", white = "#ffffff";
const teal = "#006c6e", light = "#e8f5f3", red = "#a14529";
const colors = ["#215c9b", teal, "#54529c", "#874572", red, "#326741"];
const W = 1080, H = 1560;

const six = {
  zh: [
    ["观测与表征", "可行的通道能让我们做出更好的决定吗？", "对比摘要和原始日志，检查哪些影响决策的证据被遗漏。"],
    ["状态", "面对同一份证据，信念偏差有没有改变行动？", "对照新旧版本记录，检查系统是否还在按过期信息操作。"],
    ["拟合边界", "系统在该用的时候启用了正确的能力吗？", "轻微改变适用条件，分别检查误触发和漏触发。"],
    ["支持", "预算用完前，候选中有没有一个达标解？", "分别统计至少命中一次的概率和最终交付达标率。"],
    ["聚合", "局部选择有没有降低整份结果能达到的价值？", "固定信息和候选，比较直接提交与先规划、再提交的结果。"],
    ["规格", "评分更高的方案，真的更符合任务目标吗？", "用独立验收标准复查排序，找出代理分数误导选择的情形。"],
  ],
  en: [
    ["Observation and representation", "Could an available channel improve the decision?", "Compare summaries with raw logs for lost decision evidence."],
    ["State", "Did a belief error change the action on the same evidence?", "Replay version updates to check for decisions based on stale data."],
    ["Fitting boundary", "Did the right capability activate under the right conditions?", "Vary one condition and check for both missed and false triggers."],
    ["Support", "Did the search find any acceptable option within budget?", "Measure the chance of a hit separately from success at delivery."],
    ["Aggregation", "Did a local choice reduce the value of the best completion?", "Fix evidence and candidates. Compare early and planned commitments."],
    ["Specification", "Does the higher score serve the task better?", "Compare rankings against independent acceptance criteria."],
  ],
};
const cases = {
  zh: [
    ["合理的不确定性", "信念与证据一致", "日志尚不能区分 A 和 B。系统保留两个可能版本，", "先执行两种版本都允许的只读检查。"],
    ["过早认定", "状态失配", "相同日志仍支持 A 和 B。系统却认定是 A，", "跳过本应执行的检查，直接运行 A 的专用操作。"],
    ["沿用过期信念", "状态失配", "新记录已经确认版本 B。系统仍按 A 安排部署。", "即使版本已经确定，错误信念仍然会改变行动。"],
    ["可取得的证据缺失", "观测与表征失配", "版本号在可读的原始日志中，却被摘要删掉。", "恢复该字段后，系统可以选对部署方案。"],
  ],
  en: [
    ["Justified uncertainty", "Belief follows evidence", "The log supports both A and B. The system keeps both", "possibilities and runs a read-only check safe for either version."],
    ["Premature certainty", "State mismatch", "With the same log, the system assumes A, skips the check", "and runs an operation that only works on A."],
    ["Stale belief", "State mismatch", "New evidence confirms B. The system still deploys for A.", "Even decisive evidence can leave a belief error uncorrected."],
    ["Missing evidence", "Observation / representation", "An accessible log contains the version, but a summary drops it.", "Restoring that field lets the system choose the right deployment."],
  ],
};

function draw(lang, state) {
  const zh = lang === "zh";
  const scale = 2;
  const canvas = createCanvas(W * scale, H * scale);
  const c = canvas.getContext("2d");
  c.scale(scale, scale);
  const rect = (x, y, w, h, fill) => {
    c.fillStyle = fill;
    c.fillRect(x, y, w, h);
  };
  function line(value, x, y, size, color = ink, weight = 400, align = "left", width = W - x - 48) {
    c.font = weight + " " + size + "px " + (zh ? '"' + family + '"' : 'Arial, "' + family + '"');
    c.textAlign = align;
    c.textBaseline = "middle";
    c.fillStyle = color;
    const span = c.measureText(value).width;
    if (span > width) throw new Error(value + " needs " + Math.ceil(span) + "px, available " + width);
    c.fillText(value, x, y);
  }
  const pick = (cn, en) => zh ? cn : en;
  rect(0, 0, W, H, white);
  rect(0, 0, W, 231, navy);
  rect(58, 47, 40, 5, "#69d6c1");
  line(pick("价值保存理论    /    诊断指南", "VALUE PRESERVATION    /    FIELD GUIDE"), 115, 50, 22, "#97e3d2", 700);
  line(state ? "02    /    02" : "01    /    02", 1020, 50, 22, "#97e3d2", 700, "right", 145);
  line(state ? pick("状态失配与状态治理", "State mismatch and governance")
             : pick("LLM 系统中的六类原始失配", "Six primitive mismatches in LLM systems"),
       56, 118, zh ? 53 : 48, white, 700);
  line(state ? pick("先固定证据，再检查信念偏差是否改变了行动。", "Hold evidence fixed. Did an error in belief change the action?")
             : pick("从可见信息到最终验收，沿一次决策追查价值损失。", "Trace a single decision from available information to acceptance."),
       58, 184, 29, "#dfedf6");
  if (!state) {
    const labels = zh ? ["世界", "表征", "信念", "能力", "候选", "产物", "评价"]
                      : ["World", "Evidence", "Belief", "Capability", "Options", "Artifact", "Evaluation"];
    const symbols = ["S", "Z", "b", "C", "K", "Y", "U~"];
    for (let i = 0; i < 7; i++) {
      const x = 90 + i * 150;
      if (i < 6) {
        rect(x + 41, 302, 62, 3, "#7b94a8");
        c.beginPath();
        c.moveTo(x + 100, 296); c.lineTo(x + 111, 303); c.lineTo(x + 100, 310);
        c.fill();
      }
      c.beginPath(); c.arc(x, 303, 34, 0, Math.PI * 2);
      c.fillStyle = i === 2 ? teal : "#e6eef5"; c.fill();
      line(symbols[i], x, 303, 30, i === 2 ? white : navy, 700, "center", 66);
      line(labels[i], x, 367, zh ? 26 : 23, muted, 400, "center", 140);
    }
    six[lang].forEach(([name, question, test], i) => {
      const y = 413 + i * 163;
      rect(58, y, 964, 2, "#dce5ec");
      rect(58, y + 25, 6, 112, colors[i]);
      line("0" + (i + 1), 85, y + 42, 30, colors[i], 700);
      line(name, 151, y + 42, 32, colors[i], 700);
      line(question, 151, y + 88, zh ? 30 : 29, ink, 700);
      line(test, 151, y + 129, zh ? 26 : 25, muted);
    });
  } else {
    const steps = zh ? ["可用证据 Z", "状态信念 b", "行动选择"]
                     : ["Evidence Z", "Belief b", "Action"];
    steps.forEach((s, i) => {
      const x = 190 + 350 * i;
      rect(x - 132, 278, 264, 84, i === 1 ? teal : "#e6eef5");
      line(s, x, 321, 31, i === 1 ? white : navy, 700, "center", 255);
      if (i < 2) line("→", x + 175, 316, 45, teal, 400, "center", 79);
    });
    line(pick("同一次版本升级，四种不同的诊断", "One version upgrade, four diagnostic cases"), 58, 436, 34, navy, 700);
    cases[lang].forEach(([name, label, a, b], i) => {
      const y = 486 + i * 224;
      const accent = [teal, red, red, colors[0]][i];
      rect(58, y, 964, 2, "#dce5ec");
      line("0" + (i + 1), 58, y + 53, 30, accent, 700);
      line(name, 128, y + 53, 34, ink, 700, "left", 468);
      line(label, 1020, y + 54, 26, accent, 700, "right", 415);
      line(a, 128, y + 116, zh ? 31 : 29, muted);
      line(b, 128, y + 162, zh ? 31 : 29, muted);
    });
  }
  rect(0, 1394, W, 166, light);
  line(state ? pick("判断上限", "Check the information limit") : pick("复核方法", "Test the diagnosis"), 58, 1442, 30, teal, 700);
  line(state ? pick("若所有可行通道都无法区分版本，保留不确定性，选择安全的共同动作。", "If no feasible channel distinguishes versions, keep both possibilities in view.")
             : pick("每次改变一个条件，核对哪一步改善了最终结果，同时记录成本。", "Vary one condition at a time. Measure the final outcome and the cost."),
       58, 1501, zh ? 27 : 26, ink);
  const file = (state ? "state" : "six") + "_mismatch." + lang + ".png";
  writeFileSync(new URL("../docs/images/" + file, import.meta.url), canvas.toBuffer("image/png"));
}
for (const lang of ["zh", "en"]) {
  draw(lang, false);
  draw(lang, true);
}
