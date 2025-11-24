import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerk_id: v.string(),
    username: v.string(),
    email: v.optional(v.string()),
    avatar_url: v.optional(v.string()),
    discord_id: v.string(),
    // Permission level — 0 = normal user, 1 = mod, 2 = admin, etc.
    perm_level: v.number(),
    created_at: v.number(),
    updated_at: v.number(),
  })
    .index("by_clerk_id", ["clerk_id"])
    .index("by_discord_id", ["discord_id"])
    .index("by_username", ["username"]),

  characters: defineTable({
    user_id: v.id("users"),
    first_name: v.string(),
    last_name: v.string(),
    gender: v.string(),
    date_of_birth: v.string(),
    height: v.number(),
    weight: v.number(),
    address: v.string(),
    phone_number: v.string(),
    licenses: v.array(v.id("licenses")),
    is_deceased: v.boolean(),
    created_at: v.number(),
    updated_at: v.number(),
  })
    .index("by_user_id", ["user_id"])
    .index("by_first_name", ["first_name"])
    .index("by_last_name", ["last_name"]),


  vehicles: defineTable({
    citizen_id: v.id("characters"),
    make: v.string(),
    model: v.string(),
    year: v.number(),
    color: v.string(),
    license_plate: v.string(),
    registration_status: v.string(),
    insurance_status: v.string(),
    registration_expires: v.number(),
    insurance_expires: v.number(),
    created_at: v.number(),
    updated_at: v.number(),
  })
    .index("by_citizen_id", ["citizen_id"]),


  licenses: defineTable({
    citizen_id: v.id("characters"),
    type: v.string(),
    expiration_date: v.number(),
    created_at: v.number(),
    updated_at: v.number(),
  })
    .index("by_citizen_id", ["citizen_id"]),


  incidents: defineTable({
    incident_number: v.number(),
    type: v.string(),
    status: v.string(),
    priority: v.number(),
    location: v.string(),
    description: v.string(),
    caller_name: v.string(),
    caller_phone: v.string(),
    created_at: v.number(),
    closed_at: v.number(),
  })
    .index("by_incident_number", ["incident_number"])
    .index("by_type", ["type"])
    .index("by_status", ["status"])
    .index("by_priority", ["priority"]),

  units: defineTable({
    callsign: v.string(),
    dept: v.string(),
    dept_rank: v.string(),
    status: v.string(),
    on_scene_id: v.id("incidents"),
    updated_at: v.number(),
  })
    .index("by_callsign", ["callsign"])
    .index("by_dept", ["dept"])
    .index("by_dept_rank", ["dept_rank"])
    .index("by_status", ["status"])
    .index("by_on_scene_id", ["on_scene_id"]),

  reports: defineTable({
    incident_id: v.id("incidents"),
    author_id: v.id("characters"),
    type: v.string(),
    title: v.string(),
    body: v.string(),
    status: v.string(),
    created_at: v.number(),
    updated_at: v.number(),
  })
    .index("by_incident_id", ["incident_id"])
    .index("by_author_id", ["author_id"])
    .index("by_type", ["type"])
    .index("by_status", ["status"]),

  warrants: defineTable({
    citizen_id: v.optional(v.id("characters")),
    vehicle_id: v.optional(v.id("vehicles")),
    type: v.string(),
    description: v.string(),
    issued_by: v.string(),
    status: v.string(),
    created_at: v.number(),
    expires_at: v.number(),
  })
    .index("by_citizen_id", ["citizen_id"])
    .index("by_vehicle_id", ["vehicle_id"])
    .index("by_type", ["type"])
    .index("by_status", ["status"]),
});
