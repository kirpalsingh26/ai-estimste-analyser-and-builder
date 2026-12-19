import numpy as np
from typing import List, Dict, Any, Tuple
from difflib import SequenceMatcher

try:
    from sentence_transformers import SentenceTransformer
    import faiss
    HAS_TRANSFORMERS = True
except ImportError:
    HAS_TRANSFORMERS = False


class SemanticItemMatcher:
    """
    Combines SentenceTransformer embeddings, FAISS vector indexing, fuzzy matching,
    and specification guardrails to perform accurate construction item matching.
    """

    def __init__(self, model_name: str = "all-MiniLM-L6-v2"):
        self.model_name = model_name
        self.model = None
        self.index = None
        self.items_db: List[Dict[str, Any]] = []

        if HAS_TRANSFORMERS:
            try:
                self.model = SentenceTransformer(model_name)
            except Exception:
                self.model = None

    def build_vector_index(self, items: List[Dict[str, Any]]):
        """
        Builds FAISS vector index from a list of normalized item dictionaries.
        """
        self.items_db = items
        if not items:
            return

        descriptions = [item.get("normalized_description", "") for item in items]

        if self.model and HAS_TRANSFORMERS:
            embeddings = self.model.encode(descriptions, convert_to_numpy=True)
            dimension = embeddings.shape[1]
            self.index = faiss.IndexFlatIP(dimension)
            # Normalize vectors for Cosine Similarity
            faiss.normalize_L2(embeddings)
            self.index.add(embeddings)

    def match_item(self, query_desc: str, query_spec: str = None, top_k: int = 5) -> List[Tuple[Dict[str, Any], float]]:
        """
        Matches a query description against the vector store with specification guardrails.
        """
        if not self.items_db:
            return []

        candidates: List[Tuple[Dict[str, Any], float]] = []

        # Vector embedding search if model available
        if self.model and self.index and HAS_TRANSFORMERS:
            q_emb = self.model.encode([query_desc], convert_to_numpy=True)
            faiss.normalize_L2(q_emb)
            scores, indices = self.index.search(q_emb, min(top_k * 2, len(self.items_db)))

            for idx, score in zip(indices[0], scores[0]):
                if idx < 0 or idx >= len(self.items_db):
                    continue
                cand_item = self.items_db[idx]
                final_score = float(score)

                # Specification Guardrail Penalty
                if query_spec and cand_item.get("specification"):
                    if query_spec.upper() != cand_item["specification"].upper():
                        final_score *= 0.6  # Penalty for non-matching specs (e.g. 12mm vs 16mm)

                candidates.append((cand_item, final_score))
        else:
            # Fallback Fuzzy Ratio Matcher
            for item in self.items_db:
                ratio = SequenceMatcher(None, query_desc.upper(), item.get("normalized_description", "").upper()).ratio()
                candidates.append((item, ratio))

        # Sort by score descending
        candidates.sort(key=lambda x: x[1], reverse=True)
        return candidates[:top_k]
