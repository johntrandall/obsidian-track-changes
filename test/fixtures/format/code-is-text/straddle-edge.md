# Straddling a code span edge

Opens in prose, closes in code: {author="Claude (editor)" date="2026-12-11"++start `code ++}` tail.

Opens in code, closes in prose: `code {++ end` more ++} tail.

Whole mark wraps a span: {author="Claude (editor)" date="2026-12-11"++use `foo` here++} done.

A mark holding a quoted mark: {author="Claude (editor)" date="2026-12-11"++write `{>>x<<}` first++} done.
