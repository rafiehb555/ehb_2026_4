-- Seed GoSellr / product criteria + rules directly into PSS DB (idempotent).
-- Run: npx prisma db execute --schema prisma/schema.prisma --file scripts/seed-gosellr-product.sql

-- 1) Criteria set: gosellr / product / * (8 checks)
INSERT INTO criteria_sets (id, platform_id, entity_type, entity_subtype, criteria, active, created_at, updated_at)
VALUES (
  gen_random_uuid(), 'gosellr', 'product', '*',
  '[
    {"id":"p1","label":"Product Title","field_key":"title","required":true,"sq_min":1,"check_type":"presence","check_value":null},
    {"id":"p2","label":"Title Detail (length)","field_key":"title","required":false,"sq_min":1,"check_type":"min_length","check_value":8},
    {"id":"p3","label":"Description","field_key":"description","required":true,"sq_min":1,"check_type":"min_length","check_value":20},
    {"id":"p4","label":"Price","field_key":"price","required":true,"sq_min":1,"check_type":"min_value","check_value":1},
    {"id":"p5","label":"Category","field_key":"category","required":true,"sq_min":1,"check_type":"presence","check_value":null},
    {"id":"p6","label":"Product Images","field_key":"images","required":true,"sq_min":1,"check_type":"presence","check_value":null},
    {"id":"p7","label":"In Stock","field_key":"stock","required":false,"sq_min":1,"check_type":"min_value","check_value":1},
    {"id":"p8","label":"Seller Linked","field_key":"seller_id","required":true,"sq_min":1,"check_type":"presence","check_value":null}
  ]'::jsonb,
  true, now(), now()
)
ON CONFLICT (platform_id, entity_type, entity_subtype)
DO UPDATE SET criteria = EXCLUDED.criteria, active = true, updated_at = now();

-- 2) Rules: gosellr / product (replace any existing so this is re-runnable)
DELETE FROM platform_rules WHERE platform_id = 'gosellr' AND entity_type = 'product';

INSERT INTO platform_rules
  (id, platform_id, entity_type, entity_subtype, rule_name, criteria_threshold, operator, threshold_max, action, sq_level_assigned, rejection_reason, priority, active, created_at, updated_at)
VALUES
  (gen_random_uuid(),'gosellr','product',NULL,'GoSellr - Excellent product -> Auto-approve SQ5',85,'gte',NULL,'auto_approve',5,NULL,10,true,now(),now()),
  (gen_random_uuid(),'gosellr','product',NULL,'GoSellr - Good product -> Franchise manual review',50,'gte',NULL,'franchise',NULL,NULL,20,true,now(),now()),
  (gen_random_uuid(),'gosellr','product',NULL,'GoSellr - Incomplete product -> Reject',0,'gte',NULL,'reject',NULL,'Your product does not meet the minimum listing requirements. Please add a clear title, a detailed description (20+ chars), a valid price, a category, and at least one product image before resubmitting.',30,true,now(),now());
