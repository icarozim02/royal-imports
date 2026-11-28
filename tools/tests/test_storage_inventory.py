import unittest

from tools.storage_inventory import compare


class StorageInventoryTests(unittest.TestCase):
    def test_reports_orphans_without_classifying_current_photo_as_orphan(self):
        catalog = [
            {"id": "a", "image_path": "https://example.supabase.co/storage/v1/object/public/products/a/current.webp"},
            {"id": "b", "image_path": "/catalog/local.webp"},
        ]
        objects = ["a/current.webp", "a/old.webp", "b/other.webp"]
        result = compare(catalog, objects)
        self.assertEqual(result["referenced"], ["a/current.webp"])
        self.assertEqual(result["orphan_candidates"], ["a/old.webp", "b/other.webp"])
        self.assertEqual(result["missing_references"], [])

    def test_reports_missing_object_and_ignores_unrelated_storage_url(self):
        catalog = [
            {"id": "a", "image_path": "https://example.supabase.co/storage/v1/object/public/products/a/missing.webp"},
            {"id": "b", "image_path": "https://example.com/other.webp"},
        ]
        result = compare(catalog, [])
        self.assertEqual(result["missing_references"], ["a/missing.webp"])
        self.assertEqual(result["orphan_candidates"], [])


if __name__ == "__main__":
    unittest.main()
