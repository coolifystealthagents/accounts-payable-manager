# Humanizer audit: accounts-payable

Skill: Blader Humanizer (`~/.config/opencode/skills/humanizer/SKILL.md`, pinned commit a32f24407364c74c812b43c15926d638bee1e072).
Policy: plain-language-humanizer-2026-12-08. The whole article was read before each pass against the saved pre-edit Markdown (`publishing/humanizer/accounts-payable.before.md`).

## Passes

1. **humanize** - Rewrote the saved draft in short, plain sentences aimed at a third-grade reading level. Replaced stiff wording with everyday words ("business" to "firm", "invoice number" to "bill ID", "reconcile" to "check", "vendor statement" to "vendor list", "approval" to "sign-off", "payment" to "pay", "schedule" to "set day"). Broke dense paragraphs into two or three short sentences. Kept the make-believe shop example and labeled every dollar figure as illustrative.
2. **audit** - Checked every fact, number, date, name and link against the pre-edit draft and the cited first-party sources: SEC Beginners' Guide to Financial Statements (liabilities are amounts owed to others; balance sheet shows what a company owns and owes at a fixed point in time), GAO-25-107721 (published May 15, 2025; emphasizes preventive control activities and documenting risk assessments), IRS Recordkeeping (keep records as long as needed to prove income or deductions; employment tax records at least four years), IRS Publication 538 (the accrual method aims to match income and expenses in the correct year), and the internal service link to https://accountspayablemanager.com/services/ap-reporting-support (page returns HTTP 200). All five URL targets are identical to the pre-edit draft. Numbers are unchanged; the only wording addition is writing the 2/10, net 30 discount as "2%". Heading order is unchanged; one FAQ heading swaps "business" for "firm".
3. **final_fix** - Split the four-sentence "Ask for help" paragraph into two short paragraphs. Reworded the FAQ liability answer to say "one of the most common financial liabilities a firm reports" so the secondary phrase is used plainly. Checked sentence rhythm, removed stacked qualifiers and verified there are no em dashes, filler closers, or chatbot residue.

## Result

- Reviewed sections: all 15 Markdown headings in order (H1 "Accounts payable", five H2 body sections, "Common questions" with seven H3 questions, and "References"). Unreviewed sections: none.
- Plain-language review: yes, the final Markdown was read in full for clarity.
- Facts preserved: yes (URLs, GAO number and date, SEC and IRS claims, and the labeled illustrative dollar figures).
- Humanizer gate metrics on the final Markdown: words 2734, sentences 271, average sentence words 10.09, estimated Flesch-Kincaid grade 2.9, long sentences 0.
