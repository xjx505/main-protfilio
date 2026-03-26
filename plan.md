1. *Remove meta keywords tag from index.html.*
   - According to the memory: "To comply with strict anti-spam SEO rules, never use or add the `<meta name="keywords">` tag in HTML files. Instead, use the JSON-LD `alternateName` array to safely include approved entity name variants without triggering keyword stuffing penalties."
   - The memory also states: "Never: ... use meta keywords"
2. *Review and update index.html alternateName.*
   - Ensure the `alternateName` array contains exactly the approved list from the prompt.
3. *Review and update components/NameVariants.tsx.*
   - Ensure the text variants match the approved list.
4. *Update reports/seo.*
   - Add a report that fits the expected format.
5. *Complete pre commit steps.*
   - Ensure proper testing, verification, review, and reflection are done.
6. *Submit the change.*
