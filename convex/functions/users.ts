import { mutation } from "../_generated/server";
import { v } from "convex/values";

export const syncCurrentUser = mutation({
  args: { discordId: v.string() },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }
    const clerkId = identity.subject;
    const username = identity.name ?? identity.nickname ?? identity.email?.split("@")[0] ?? "User";
    const email = identity.email ?? undefined;
    const avatarUrl = identity.pictureUrl ?? undefined;

    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerk_id", clerkId))
      .unique();

    const now = Date.now();

    if (existing) {
      await ctx.db.patch(existing._id, {
        username,
        email,
        avatar_url: avatarUrl,
        discord_id: args.discordId,
        updated_at: now,
      });
      return existing;
    }

    const newId = await ctx.db.insert("users", {
      clerk_id: clerkId,
      username,
      email,
      avatar_url: avatarUrl,
      discord_id: args.discordId,
      perm_level: 0,
      created_at: now,
      updated_at: now,
    });

    return await ctx.db.get(newId);
  },
});