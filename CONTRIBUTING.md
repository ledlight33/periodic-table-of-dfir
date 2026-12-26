# Contributing to THE PERIODIC TABLE OF DFIR

Thanks for your interest in improving this project! Here's how you can help.

## Ways to Contribute

### 1. Suggest a New Tool
Open an issue with:
- Tool name and official URL
- Which category it belongs to
- License type: open source (`os`), commercial (`cm`), free (`fr`), freemium (`fm`) or standard (`std`)
- A one-line description
- Why it should be included

### 2. Report an Error
Open an issue if you notice:
- Wrong URL for a tool
- Incorrect license type
- Outdated tool (abandoned/archived)
- Typo or broken link

### 3. Propose a Change
For bigger changes (new categories, layout changes, feature ideas), open an issue first to discuss before submitting code.

### 4. Submit a Pull Request
1. Fork the repository
2. Create a feature branch (`git checkout -b fix/update-tool-xyz`)
3. Make your changes
4. Run `node scripts/build-tools-json.mjs` after any change to the tool data, then open `index.html` and check that nothing broke
5. Submit a PR with a clear description of what and why

## Guidelines

- Keep the total at 118 tools (matching the real periodic table). To add a tool, propose which one it replaces and why.
- Every tool in `script.js` must have: number (`n`), symbol (`s`), name, category (`cat`), license (`l`), row and column (`r`, `c`), platforms (`os`), official URL and a one-line description (`d`). An install command (`install`) is optional.
- Symbols are 2 characters and must be unique, also when upper and lower case are ignored (Ab and AB clash).
- If a change moves a count (tools, licenses, categories), update the numbers written by hand in `index.html`, `print.html`, `poster.html` and `README.md`.
- Don't commit PDFs or images. The author rebuilds them with `scripts/export-print.py` before a release.
- Don't submit commercial tools without verifying they're still actively sold/maintained.

## License of Contributions

By contributing, you license your contribution under this project's licenses (MIT for code, CC BY-NC 4.0 for content) and allow Marino Bekios to also license it commercially. See [LICENSE](LICENSE).

## Code of Conduct

Be respectful, constructive, and professional. We're all here to make DFIR better.

## Questions?

Open an issue or reach out on [LinkedIn](https://linkedin.com/in/marbekios).
