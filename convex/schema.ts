import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const schema = defineSchema({
  ...authTables,

  leads: defineTable({
    // Contact info
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    companyName: v.string(),
    websiteUrl: v.optional(v.string()),

    // Qualification
    annualRevenue: v.optional(v.string()),
    monthlyMarketingSpend: v.optional(v.string()),
    primaryServices: v.optional(v.array(v.string())),
    biggestChallenge: v.optional(v.string()),
    currentLeadSources: v.optional(v.string()),

    // Tracking
    source: v.string(), // "audit", "contact", "calculator", "landing"
    status: v.union(
      v.literal("new"),
      v.literal("contacted"),
      v.literal("qualified"),
      v.literal("proposal_sent"),
      v.literal("closed_won"),
      v.literal("closed_lost"),
    ),
    qualityScore: v.optional(v.number()), // 1-100
    notes: v.optional(v.string()),
  })
    .index("by_email", ["email"])
    .index("by_status", ["status"])
    .index("by_source", ["source"]),

  auditRequests: defineTable({
    leadId: v.optional(v.id("leads")),
    websiteUrl: v.string(),
    email: v.string(),
    companyName: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("in_progress"),
      v.literal("completed"),
    ),
    // Audit scores (filled after review)
    mobileScore: v.optional(v.number()),
    seoScore: v.optional(v.number()),
    conversionScore: v.optional(v.number()),
    speedScore: v.optional(v.number()),
    trustScore: v.optional(v.number()),
    competitiveScore: v.optional(v.number()),
    overallScore: v.optional(v.number()),
    findings: v.optional(v.string()),
  })
    .index("by_email", ["email"])
    .index("by_status", ["status"])
    .index("by_leadId", ["leadId"]),
});

export default schema;
