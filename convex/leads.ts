import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Submit a new lead from any form
export const submit = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    companyName: v.string(),
    websiteUrl: v.optional(v.string()),
    annualRevenue: v.optional(v.string()),
    monthlyMarketingSpend: v.optional(v.string()),
    primaryServices: v.optional(v.array(v.string())),
    biggestChallenge: v.optional(v.string()),
    currentLeadSources: v.optional(v.string()),
    source: v.string(),
  },
  returns: v.id("leads"),
  handler: async (ctx, args) => {
    // Calculate quality score based on qualification data
    let qualityScore = 30; // Base score for any lead

    if (args.annualRevenue) {
      const rev = args.annualRevenue;
      if (rev === "$3M+") qualityScore += 30;
      else if (rev === "$1M–$3M") qualityScore += 25;
      else if (rev === "$500K–$1M") qualityScore += 15;
      else qualityScore += 5;
    }

    if (args.monthlyMarketingSpend) {
      const spend = args.monthlyMarketingSpend;
      if (spend === "$5,000+") qualityScore += 20;
      else if (spend === "$2,000–$5,000") qualityScore += 15;
      else if (spend === "$500–$2,000") qualityScore += 10;
      else qualityScore += 3;
    }

    if (args.websiteUrl) qualityScore += 5;
    if (args.biggestChallenge) qualityScore += 5;
    if (args.primaryServices && args.primaryServices.length > 0) qualityScore += 5;

    const leadId = await ctx.db.insert("leads", {
      ...args,
      status: "new",
      qualityScore: Math.min(qualityScore, 100),
    });

    return leadId;
  },
});

// Submit an audit request (creates lead + audit entry)
export const submitAudit = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    companyName: v.string(),
    websiteUrl: v.string(),
    annualRevenue: v.optional(v.string()),
    monthlyMarketingSpend: v.optional(v.string()),
    primaryServices: v.optional(v.array(v.string())),
    biggestChallenge: v.optional(v.string()),
  },
  returns: v.object({
    leadId: v.id("leads"),
    auditId: v.id("auditRequests"),
  }),
  handler: async (ctx, args) => {
    // Create the lead first
    let qualityScore = 40; // Higher base for audit requests (more engaged)

    if (args.annualRevenue) {
      const rev = args.annualRevenue;
      if (rev === "$3M+") qualityScore += 25;
      else if (rev === "$1M–$3M") qualityScore += 20;
      else if (rev === "$500K–$1M") qualityScore += 12;
      else qualityScore += 5;
    }

    if (args.monthlyMarketingSpend) {
      const spend = args.monthlyMarketingSpend;
      if (spend === "$5,000+") qualityScore += 15;
      else if (spend === "$2,000–$5,000") qualityScore += 12;
      else if (spend === "$500–$2,000") qualityScore += 8;
      else qualityScore += 3;
    }

    if (args.biggestChallenge) qualityScore += 5;

    const leadId = await ctx.db.insert("leads", {
      name: args.name,
      email: args.email,
      phone: args.phone,
      companyName: args.companyName,
      websiteUrl: args.websiteUrl,
      annualRevenue: args.annualRevenue,
      monthlyMarketingSpend: args.monthlyMarketingSpend,
      primaryServices: args.primaryServices,
      biggestChallenge: args.biggestChallenge,
      source: "audit",
      status: "new",
      qualityScore: Math.min(qualityScore, 100),
    });

    const auditId = await ctx.db.insert("auditRequests", {
      leadId,
      websiteUrl: args.websiteUrl,
      email: args.email,
      companyName: args.companyName,
      status: "pending",
    });

    return { leadId, auditId };
  },
});

// Admin: list all leads
export const list = query({
  args: {},
  returns: v.array(
    v.object({
      _id: v.id("leads"),
      _creationTime: v.number(),
      name: v.string(),
      email: v.string(),
      phone: v.string(),
      companyName: v.string(),
      websiteUrl: v.optional(v.string()),
      annualRevenue: v.optional(v.string()),
      monthlyMarketingSpend: v.optional(v.string()),
      primaryServices: v.optional(v.array(v.string())),
      biggestChallenge: v.optional(v.string()),
      currentLeadSources: v.optional(v.string()),
      source: v.string(),
      status: v.union(
        v.literal("new"),
        v.literal("contacted"),
        v.literal("qualified"),
        v.literal("proposal_sent"),
        v.literal("closed_won"),
        v.literal("closed_lost"),
      ),
      qualityScore: v.optional(v.number()),
      notes: v.optional(v.string()),
    }),
  ),
  handler: async (ctx) => {
    return await ctx.db.query("leads").order("desc").collect();
  },
});

// Admin: update lead status
export const updateStatus = mutation({
  args: {
    leadId: v.id("leads"),
    status: v.union(
      v.literal("new"),
      v.literal("contacted"),
      v.literal("qualified"),
      v.literal("proposal_sent"),
      v.literal("closed_won"),
      v.literal("closed_lost"),
    ),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await ctx.db.patch(args.leadId, { status: args.status });
    return null;
  },
});

// Admin: add note to lead
export const addNote = mutation({
  args: {
    leadId: v.id("leads"),
    notes: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await ctx.db.patch(args.leadId, { notes: args.notes });
    return null;
  },
});
