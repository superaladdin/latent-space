import IntuitionBlock from "@/components/concepts/IntuitionBlock";
import MathFormula from "@/components/concepts/MathFormula";
import CodeExample from "@/components/concepts/CodeExample";
import MisconceptionBlock from "@/components/concepts/MisconceptionBlock";
import RelatedLinks from "@/components/concepts/RelatedLinks";

export const rlhfDetail = {
  id: "rlhf",
  nameZh: "RLHF",
  nameEn: "Reinforcement Learning from Human Feedback",
  layer: 4 as const,
  definition:
    "通过收集人类对模型输出的偏好反馈，训练一个奖励模型来近似人类判断，再用强化学习（PPO）持续优化语言模型的对齐方法。InstructGPT 和 ChatGPT 的核心技术。",
  sections: [
    {
      title: "直觉解释",
      content: (
        <div className="space-y-4">
          <IntuitionBlock
            icon="🐕"
            analogy="RLHF 像训练一只导盲犬"
            explanation="预训练的 LLM 就像一条聪明但野性的狗——它掌握了语言（预测下一个 Token），但不知道'好行为'是什么。SFT 是给它看示范（有人手把手教它做某些行为），RLHF 是让训犬师（人类评估员）持续给它打分，强化好行为（有帮助、诚实、无害），惩罚坏行为（有害、虚假、无用）。"
          />
          <IntuitionBlock
            icon="⚖️"
            analogy="奖励模型是人类偏好的'数字化'"
            explanation="人类每次手工标注成本极高。解决方案：训练一个奖励模型（RM）学习人类判断，然后用 RM 自动评分。训练数据是人类选择偏好对：'回答A' vs '回答B'，选哪个更好。RM 学习后，每秒能处理数百条回应，无需人类在场。"
          />
          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-sm font-semibold mb-4" style={{ color: "#1a1a2e" }}>RLHF 三阶段流程</p>
            <div className="space-y-3">
              {[
                {
                  step: "① SFT（监督微调）",
                  desc: "收集高质量的指令-回答数据（数万条），用监督学习微调预训练模型。模型学会了基本的对话格式，但还不知道什么答案'最好'。",
                  color: "#10B981",
                },
                {
                  step: "② RM（奖励模型训练）",
                  desc: "让 SFT 模型生成多个回答，人类标注员从中选出最优。用这些偏好对数据训练奖励模型，使其能自动预测人类会偏好哪个回答。",
                  color: "#3B82F6",
                },
                {
                  step: "③ PPO（强化学习优化）",
                  desc: "用 PPO 算法以 RM 为环境，反复让模型生成回答、获取奖励分数、更新参数。同时加入 KL 散度约束，防止模型漂离 SFT 版本太远（避免奖励欺骗）。",
                  color: "#8B5CF6",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-3 p-3 rounded-xl"
                  style={{ backgroundColor: `${item.color}10`, border: `1px solid ${item.color}20` }}
                >
                  <span className="text-xs font-bold flex-shrink-0 mt-0.5" style={{ color: item.color }}>
                    {item.step}
                  </span>
                  <p className="text-xs leading-relaxed" style={{ color: "#4a4a5a" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "数学表达",
      content: (
        <div className="space-y-6">
          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>奖励模型训练目标（Bradley-Terry 偏好模型）</p>
            <MathFormula
              display
              formula="\mathcal{L}_{RM} = -\mathbb{E}_{(x, y_w, y_l)}\!\left[\log \sigma\!\left(r_\theta(x, y_w) - r_\theta(x, y_l)\right)\right]"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              对于同一提示 x，被人类偏好的回答 y_w 的奖励分应高于较差的回答 y_l。σ 是 sigmoid 函数，这等价于让两者奖励差的 logistic 概率最大化。
            </p>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>PPO 优化目标（含 KL 惩罚）</p>
            <MathFormula
              display
              formula="\mathcal{J}(\theta) = \mathbb{E}_{x, y \sim \pi_\theta}\!\left[r_\phi(x, y) - \beta \cdot \text{KL}\!\left(\pi_\theta(\cdot|x) \| \pi_{\text{ref}}(\cdot|x)\right)\right]"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              最大化奖励的同时，最小化与参考模型（SFT 模型）的 KL 散度。β 是惩罚系数——β 太大则模型几乎不更新，β 太小则模型会"奖励欺骗"（找到 RM 的漏洞而非真正变好）。
            </p>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: "#F8F6F1", border: "1px solid #E5E1D8" }}>
            <p className="text-xs font-semibold mb-3" style={{ color: "#6366F1" }}>PPO 裁剪目标（防止更新步长过大）</p>
            <MathFormula
              display
              formula="\mathcal{L}^{\text{CLIP}} = \mathbb{E}_t\!\left[\min\!\left(r_t(\theta) A_t,\ \text{clip}(r_t(\theta), 1-\epsilon, 1+\epsilon) A_t\right)\right]"
            />
            <p className="text-xs mt-3" style={{ color: "#4a4a5a" }}>
              r_t 是新旧策略的比值，A_t 是优势函数估计。裁剪确保策略更新不超过 ε（通常 0.2），避免训练崩溃。
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "代码示例",
      content: (
        <CodeExample
          title="rlhf_simplified.py"
          language="python"
          code={`# RLHF 流程的简化示意（非生产代码）
# 实际实现参考: trl 库, DeepSpeed-Chat, OpenRLHF

import torch
import torch.nn as nn
from transformers import AutoModelForCausalLM, AutoTokenizer

# === 阶段 1: SFT（监督微调）===
# 用高质量的指令-回答对进行标准的 next-token prediction 训练
# 数据格式: {"prompt": "...", "response": "..."}
# 代码略（标准 fine-tuning）

# === 阶段 2: 奖励模型 ===
class RewardModel(nn.Module):
    def __init__(self, base_model_name: str):
        super().__init__()
        self.backbone = AutoModelForCausalLM.from_pretrained(base_model_name)
        d_model = self.backbone.config.hidden_size
        # 将最后一个 token 的隐层状态映射为标量奖励
        self.reward_head = nn.Linear(d_model, 1, bias=False)

    def forward(self, input_ids, attention_mask):
        outputs = self.backbone(input_ids, attention_mask=attention_mask,
                                output_hidden_states=True)
        # 取最后一个 token 的隐层状态
        last_hidden = outputs.hidden_states[-1][:, -1, :]
        reward = self.reward_head(last_hidden).squeeze(-1)
        return reward   # (batch,)

def reward_model_loss(reward_model, chosen_ids, rejected_ids, mask_c, mask_r):
    """Bradley-Terry 偏好损失"""
    r_chosen   = reward_model(chosen_ids,   mask_c)   # 被选择的回答的奖励
    r_rejected = reward_model(rejected_ids, mask_r)   # 被拒绝的回答的奖励
    # r_chosen 应大于 r_rejected
    loss = -torch.log(torch.sigmoid(r_chosen - r_rejected)).mean()
    return loss

# === 阶段 3: PPO 训练循环（简化）===
def rlhf_training_step(
    policy_model,      # 要优化的策略模型（初始化为 SFT 模型）
    ref_model,         # 参考模型（冻结的 SFT 模型，计算 KL）
    reward_model,      # 训练好的奖励模型
    prompt_ids,        # 提示 token IDs
    beta=0.1,          # KL 惩罚系数
):
    # 1. 策略模型生成回答
    generated = policy_model.generate(prompt_ids, max_new_tokens=256)

    # 2. 奖励模型打分
    reward = reward_model(generated, attention_mask=...)

    # 3. 计算 KL 散度（防止偏离参考模型太远）
    with torch.no_grad():
        ref_logprobs  = ref_model(generated).logits.log_softmax(-1)
    policy_logprobs = policy_model(generated).logits.log_softmax(-1)
    kl = (policy_logprobs.exp() * (policy_logprobs - ref_logprobs)).sum(-1).mean()

    # 4. 总奖励 = 语言奖励 - KL 惩罚
    total_reward = reward - beta * kl

    # 5. PPO 更新（计算优势，裁剪目标，反向传播）
    # ... PPO clip 代码略 ...
    return total_reward.mean()

# 实际使用推荐 trl 库
from trl import PPOTrainer, PPOConfig
# config = PPOConfig(learning_rate=1e-5, batch_size=16, ...)
# trainer = PPOTrainer(config, policy_model, ref_model, tokenizer, reward_model=reward_model)`}
        />
      ),
    },
    {
      title: "常见误解",
      content: (
        <MisconceptionBlock
          items={[
            {
              myth: "RLHF 让模型'更聪明'——提高了它的智能",
              reality: "RLHF 不增加模型的知识或推理能力，它调整的是模型'愿意说什么'。它让模型的输出更符合人类偏好（更有帮助、更诚实），但预训练阶段已决定了知识边界。提高能力靠更大的模型和更多数据，而非 RLHF。",
            },
            {
              myth: "奖励越高越好，应该无限优化",
              reality: "过度优化奖励模型会导致'奖励欺骗'（Goodhart's Law）——模型找到了在 RM 上得高分但实际上质量差的输出（如过度奉承、重复用户观点、输出看起来自信但实际错误的答案）。这是 KL 惩罚和仔细设计评估体系的原因。",
            },
            {
              myth: "PPO 是 RLHF 的唯一算法，也是最优选择",
              reality: "PPO 计算代价高昂，需要同时运行四个模型（policy, ref, reward, critic）。最新研究表明 DPO（Direct Preference Optimization）直接从偏好对优化，无需奖励模型和 RL 循环，更简单且效果相当。2024年起 DPO 及其变体已大量取代 PPO。",
            },
          ]}
        />
      ),
    },
    {
      title: "关联概念与延伸阅读",
      content: (
        <RelatedLinks
          relatedIds={["sft", "reward-model", "pretraining", "next-token", "temperature"]}
          readings={[
            {
              label: "InstructGPT 论文（Ouyang et al., 2022）",
              href: "https://arxiv.org/abs/2203.02155",
              note: "RLHF 应用于 LLM 的奠基论文",
            },
            {
              label: "Learning to Summarize from Human Feedback",
              href: "https://arxiv.org/abs/2009.01325",
              note: "OpenAI 早期 RLHF 实验",
            },
            {
              label: "Direct Preference Optimization（DPO）",
              href: "https://arxiv.org/abs/2305.18290",
              note: "无需 RL 的偏好优化，实践中取代 PPO",
            },
            {
              label: "trl 库文档（Hugging Face）",
              href: "https://huggingface.co/docs/trl",
              note: "PPO/DPO/RLHF 的生产级实现",
            },
          ]}
        />
      ),
    },
  ],
};
