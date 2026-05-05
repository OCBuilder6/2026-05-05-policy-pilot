import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      companyName,
      industry,
      companySize,
      aiUseCases,
      dataTypes,
      regulatoryFrameworks,
      riskTolerance,
    } = body;

    if (!companyName || !industry) {
      return NextResponse.json(
        { error: "Company name and industry are required." },
        { status: 400 }
      );
    }

    const useCasesList = Array.isArray(aiUseCases) ? aiUseCases.join(", ") : aiUseCases;
    const dataTypesList = Array.isArray(dataTypes) ? dataTypes.join(", ") : dataTypes;
    const frameworksList = Array.isArray(regulatoryFrameworks)
      ? regulatoryFrameworks.join(", ")
      : regulatoryFrameworks;

    const prompt = `You are a senior legal and compliance expert specializing in AI governance. Generate a comprehensive, board-ready AI Governance & Acceptable Use Policy for the following organization.

Company Details:
- Company Name: ${companyName}
- Industry: ${industry}
- Company Size: ${companySize || "Not specified"}
- AI Use Cases: ${useCasesList || "General business automation and productivity"}
- Data Types Processed by AI: ${dataTypesList || "Business data"}
- Regulatory Frameworks to Address: ${frameworksList || "EU AI Act, ISO 42001"}
- Risk Tolerance: ${riskTolerance || "Moderate"}

Generate a professional, comprehensive AI Governance Policy. The policy should:
1. Be specific to their industry and use cases (not generic boilerplate)
2. Address the specific regulatory frameworks mentioned
3. Include concrete, actionable requirements (not vague platitudes)
4. Cover governance structure, acceptable use, prohibited uses, data handling, human oversight, vendor management, incident response, and employee training
5. Include compliance checkpoints and accountability mechanisms
6. Be written in clear, professional language that legal, technical, and business teams can all understand

Format the policy with clear sections using markdown-style headers (##, ###) and bullet points where appropriate. Make it 600-900 words — substantive but readable.

Start directly with the policy document title, no preamble.`;

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const policyText =
      message.content[0].type === "text" ? message.content[0].text : "";

    return NextResponse.json({
      policy: policyText,
      generatedAt: new Date().toISOString(),
      companyName,
      industry,
    });
  } catch (error) {
    console.error("Policy generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate policy. Please try again." },
      { status: 500 }
    );
  }
}
