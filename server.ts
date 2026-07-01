import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client (Lazy initialization & check)
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } else {
    console.warn("WARNING: GEMINI_API_KEY is not defined in environment variables. Audit and AI assessment tools will fall back to smart rule-based mock responses.");
  }

  // API Route: Website Audit
  app.post("/api/audit", async (req, res) => {
    try {
      const { name, business, phone, email, websiteUrl, challenge } = req.body;
      if (!name || !business || !email) {
        return res.status(400).json({ error: "Name, Business name, and Email are required." });
      }

      if (ai) {
        const prompt = `
          You are the lead Creative Director and SEO Strategist at Harsh Digital Studio (HDS), an elite digital marketing agency in India.
          Analyze this lead information and generate a premium, customized digital audit and 5-step SEO / marketing roadmap.
          
          Lead Details:
          - Client Name: ${name}
          - Business Name: ${business}
          - Contact Email: ${email}
          - Phone: ${phone || 'Not provided'}
          - Website URL: ${websiteUrl || 'No current website (needs one built from scratch!)'}
          - Main Marketing Challenge: ${challenge || 'General local visibility & lead generation'}

          Please return a highly detailed JSON object matching this structure EXACTLY. Make sure you return RAW JSON only. Do not wrap the output in markdown block like \`\`\`json.
          Structure:
          {
            "score": 50,
            "status": "Critical Needs" | "Needs Optimization" | "Good Base",
            "findings": [
              { "category": "SEO & Visibility", "status": "poor" | "fair" | "good", "detail": "short analysis detail" },
              { "category": "Performance & Speed", "status": "poor" | "fair" | "good", "detail": "short analysis detail" },
              { "category": "Conversion Rate Optimization (CRO)", "status": "poor" | "fair" | "good", "detail": "short analysis detail" },
              { "category": "AI & Automation Ready", "status": "poor" | "fair" | "good", "detail": "short analysis detail" }
            ],
            "roadmap": [
              { "step": 1, "title": "step title", "impact": "High" | "Medium" | "Low", "description": "detailed recommendation action item description specifically for this client" },
              { "step": 2, "title": "step title", "impact": "High" | "Medium" | "Low", "description": "detailed recommendation action item description specifically for this client" },
              { "step": 3, "title": "step title", "impact": "High" | "Medium" | "Low", "description": "detailed recommendation action item description specifically for this client" },
              { "step": 4, "title": "step title", "impact": "High" | "Medium" | "Low", "description": "detailed recommendation action item description specifically for this client" },
              { "step": 5, "title": "step title", "impact": "High" | "Medium" | "Low", "description": "detailed recommendation action item description specifically for this client" }
            ],
            "consultationOffer": "Personalized 1-on-1 greeting explaining how Harsh Digital Studio can scale their specific business."
          }
        `;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          },
        });

        const resultText = response.text || "{}";
        const parsed = JSON.parse(resultText.trim());
        return res.json(parsed);
      } else {
        // Fallback mock
        return res.json(getFallbackAudit(name, business, websiteUrl, challenge));
      }
    } catch (error: any) {
      console.error("Audit API Error:", error);
      res.status(500).json({ error: "Failed to generate website audit. " + error.message });
    }
  });

  // API Route: AI Readiness Assessment
  app.post("/api/ai-readiness", async (req, res) => {
    try {
      const { businessName, industry, answers } = req.body; // answers is an array of objects/options
      if (!businessName || !answers) {
        return res.status(400).json({ error: "Business name and answers are required." });
      }

      if (ai) {
        const prompt = `
          You are an AI automation consultant at Harsh Digital Studio (HDS).
          Analyze the following questionnaire response from a business to evaluate their AI Readiness Score and provide customized recommendations.

          Business Name: ${businessName}
          Industry/Niche: ${industry || 'Local Business'}
          Questionnaire Responses:
          ${JSON.stringify(answers, null, 2)}

          Please return a highly detailed JSON object matching this structure EXACTLY. Return RAW JSON only, without any markdown enclosing wrapper.
          Structure:
          {
            "readinessScore": 45,
            "tier": "Aspirational" | "Foundational" | "Integration Ready" | "AI Native Leader",
            "summary": "overall assessment of current posture",
            "strengths": ["strength 1", "strength 2"],
            "gaps": ["gap 1", "gap 2"],
            "opportunities": [
              { "tool": "tool name", "benefit": "how it benefits them", "priority": "High" | "Medium" | "Low" },
              { "tool": "tool name", "benefit": "how it benefits them", "priority": "High" | "Medium" | "Low" },
              { "tool": "tool name", "benefit": "how it benefits them", "priority": "High" | "Medium" | "Low" }
            ],
            "nextSteps": ["next step 1", "next step 2", "next step 3"]
          }
        `;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          },
        });

        const resultText = response.text || "{}";
        const parsed = JSON.parse(resultText.trim());
        return res.json(parsed);
      } else {
        return res.json(getFallbackAIReadiness(businessName, industry, answers));
      }
    } catch (error: any) {
      console.error("AI Readiness API Error:", error);
      res.status(500).json({ error: "Failed to run AI assessment. " + error.message });
    }
  });

  // API Route: Contact Form Submission
  app.post("/api/contact", (req, res) => {
    const { name, email, phone, business, challenge, services } = req.body;
    console.log("New Lead Received:", { name, email, phone, business, challenge, services });
    return res.json({
      success: true,
      message: `Thank you, ${name}! Your consultation request for ${business || 'your business'} has been received. Our team will contact you at ${email} or via WhatsApp at ${phone} within the next 2 hours.`
    });
  });

  // Serve Vite static assets or setup Vite Dev Server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Fallback audit generator
function getFallbackAudit(name: string, business: string, url: string, challenge: string) {
  const hasUrl = !!url;
  const score = hasUrl ? 54 : 22;
  return {
    score,
    status: hasUrl ? "Needs Optimization" : "Critical Needs",
    findings: [
      {
        category: "SEO & Visibility",
        status: hasUrl ? "fair" : "poor",
        detail: hasUrl 
          ? "Basic setup detected but missing local Schema markup and mobile rich-card structured data. Google Business Profile has under-optimized listings."
          : "No website detected. Your business is currently invisible to 85% of potential clients searching online in your area."
      },
      {
        category: "Performance & Speed",
        status: hasUrl ? "fair" : "poor",
        detail: hasUrl 
          ? "Uncompressed imagery and outdated styling sheets are slowing load-times down. Fully interactive load speed is 4.2 seconds."
          : "N/A - Critical priority is to build a premium responsive React & Tailwind framework designed to load in under 1.2s."
      },
      {
        category: "Conversion Rate Optimization (CRO)",
        status: "poor",
        detail: "Missing interactive booking funnels, automated conversational responders, or visual trust proofs. Standard forms yield below 2% conversion rates."
      },
      {
        category: "AI & Automation Ready",
        status: "poor",
        detail: "No conversational web receivers or booking links. Incoming off-hour leads go completely unanswered, driving potential business to direct local rivals."
      }
    ],
    roadmap: [
      {
        step: 1,
        title: hasUrl ? "Upgrade Core Web Vitals to 100" : "Launch Premium HDS High-Conversion Hub",
        impact: "High",
        description: hasUrl 
          ? "Optimize imagery pipelines, swap static templates with responsive next-gen builds, and implement fast server-side hydration scripts."
          : `Create a gorgeous, custom responsive hub with Inter typography, premium micro-interactions, and conversion-optimized funnels for ${business}.`
      },
      {
        step: 2,
        title: "Deploy Maps Pack Booster System",
        impact: "High",
        description: `Implement deep review-amplifying triggers and keyword-integrated business tags to scale ${business} into the Google Maps Top-3 pack.`
      },
      {
        step: 3,
        title: "24/7 AI Receptionist & Booking Automator",
        impact: "High",
        description: "Deploy an intelligent AI agent on your new hub to chat with customers, qualify target service paths, and sync direct appointments with your calendar."
      },
      {
        step: 4,
        title: "High-ROI Social & Video Retargeting Ads",
        impact: "Medium",
        description: "Create cinematic short-form promotional videos paired with localized Meta and Google search ads pointing directly to your new HDS funnel."
      },
      {
        step: 5,
        title: "Review-Loop SMS & Email Nurturing Sequences",
        impact: "Medium",
        description: "Configure post-visit feedback loops that generate positive review triggers on complete autopilot, rapidly cementing local community dominance."
      }
    ],
    consultationOffer: `Hi ${name}, based on our evaluation of ${business}, we see tremendous opportunity to double your local inbound leads. Let's schedule a brief call to customize this growth framework for you!`
  };
}

// Fallback AI Readiness
function getFallbackAIReadiness(businessName: string, industry: string, answers: any) {
  return {
    readinessScore: 42,
    tier: "Foundational",
    summary: `${businessName} has general digital setups established, but processes for lead intake, appointment booking, and customer engagement are highly manual.`,
    strengths: [
      "Aware of digital channels and local search visibility",
      "Ready to explore automated business scaling systems"
    ],
    gaps: [
      "No 24/7 lead responses or support assistants",
      "No direct calendar automation or database pipeline integrations",
      "Lack of personalized tracking loops on user inquiries"
    ],
    opportunities: [
      {
        tool: "HDS AI Web Receptionist",
        benefit: "Answers customer queries, qualifies leads, and logs appointments 24/7.",
        priority: "High"
      },
      {
        tool: "Automated Review Harvester",
        benefit: "Sends SMS/WhatsApp prompts after purchase, immediately routing to Google reviews.",
        priority: "High"
      },
      {
        tool: "GBP Instant Responder",
        benefit: "Secures high rankings by replying to client messages within 60 seconds on autopilot.",
        priority: "Medium"
      }
    ],
    nextSteps: [
      "Set up a free 15-minute consultation with Harsh Digital Studio.",
      "Launch a custom conversational receptionist node on your web page.",
      "Link your Facebook & Google lead forms with automated WhatsApp triggers."
    ]
  };
}

startServer();
