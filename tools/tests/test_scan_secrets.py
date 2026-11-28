import unittest

from tools.scan_secrets import classify


class SecretScanTests(unittest.TestCase):
    def test_classifies_private_key_and_ignores_publishable_key(self):
        text = "NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_12345678901234567890\nSUPABASE_SECRET=sb_secret_" + "12345678901234567890"
        self.assertEqual(classify(text), ["supabase_secret"])

    def test_reports_database_url_with_embedded_password(self):
        self.assertEqual(classify("DB=postgresql://user:" + "password@example.test/db"), ["database_password_url"])


if __name__ == "__main__":
    unittest.main()
