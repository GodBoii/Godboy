# Résumé

The footer opens `/resume.html`. Its semantic résumé article is the source for the PDF **and** the Print action. The embedded desktop viewer, Open PDF, and Download PDF all use `public/Prajwal-Ghadge-Resume.pdf`. Devices without an inline PDF reader start in text view.

To update: edit the article in `public/resume.html` and start the portfolio with `npm run dev`. Open `/resume.html` in Chrome or Edge, choose **Print → Save as PDF** (A4, 100% scale, no headers or footers), and replace `public/Prajwal-Ghadge-Resume.pdf`. Check it is one page, the text is selectable, and the links still work.

Claim sources: the [Aetheria founder page](https://aetheriaai.online/contact) and [release notes](https://aetheriaai.online/changelog), the [MTPX package](https://pypi.org/project/mtpx/), the [PCA repository](https://github.com/GodBoii/Polymathic-Cognitive-Architecture-PCA-/), and the [PolyCognition codebase](https://github.com/GodBoii/agentic-trading). The contact and project timeline match the portfolio's `data/site.ts`.
