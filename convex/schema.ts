import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    // Clerk user ID, e.g. "user_2abcDEFgHiJKLm"
    clerk_id: v.string(),
    // Preferred display name
    username: v.string(),
    // Optional email and avatar
    email: v.optional(v.string()),
    avatar_url: v.optional(v.string()),
    // Discord user ID (required)
    discord_id: v.string(),
    // Permission level — 0 = normal user, 1 = mod, 2 = admin, etc.
    perm_level: v.number(),
    // Timestamps (Unix epoch in ms)
    created_at: v.number(),
    updated_at: v.number(),
  })
    // Look up by Clerk ID
    .index("by_clerk_id", ["clerk_id"])
    // Look up by Discord ID if present
    .index("by_discord_id", ["discord_id"])
    // Optionally, index by username for lookup
    .index("by_username", ["username"]),
});

