# STL ↔ Project Integration Plan
- Current code mn SQ (0–5) chal raha hai — STL engine usko EXTEND karega (replace nahi):
  mapping: sq_level×20 ≈ STL score band (additive `stl_score`/`stl_level` fields)
- Inputs: PSS (3001) levels · CRB (3003) levels · DMO behaviour events (GoSellr orders/reviews/complaints)
- Output API: GET /stl/:entity → score+level+breakdown · POST /stl/recalc (event-driven)
- GoSellr ranking (Phase 5) isi se sort karega.
