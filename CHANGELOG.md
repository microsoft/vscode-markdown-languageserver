# Changelog

# Unreleased
- Require Node.js 24.23.0 or newer and npm 11.21.3 or newer.

# Unreleased
- Fix a crash when updating relative links pasted between Markdown documents ([microsoft/vscode#323131](https://github.com/microsoft/vscode/issues/323131)).
- Send Node.js console output as strings in `window/logMessage` notifications, including when logging objects or errors ([#8](https://github.com/microsoft/vscode-markdown-languageserver/issues/8)).
- Keep unsaved edits in memory when a watched file changes on disk so diagnostics use the open document's contents ([#26](https://github.com/microsoft/vscode-markdown-languageserver/pull/26)).
- Keep links up to date after unsaved edits in Markdown language variants synchronized by the client ([#28](https://github.com/microsoft/vscode-markdown-languageserver/pull/28)).
- Update esbuild and pin dependency versions for reproducible builds ([#24](https://github.com/microsoft/vscode-markdown-languageserver/pull/24), [#29](https://github.com/microsoft/vscode-markdown-languageserver/pull/29)).

# 0.5.0 — June 9, 2026
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.5.0.  See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#050-june-9-2026) for details.

# 0.5.0-alpha.16 — June 2, 2026
- Fix so clients can use correct lsp types.

# 0.5.0-alpha.15 — May 1, 2026
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.5.0-alpha.13. See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#050-alpha13--april-30-2026) for details.
- Switched to ship server as esm

# 0.5.0-alpha.14 — April 29, 2026
- Switch back to shipping bundled server file

# 0.5.0-alpha.13 — April 23, 2026
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.5.0-alpha.12. See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#050-alpha12--april-23-2026) for details.
- Switch to using esbuild instead of webpack

# 0.5.0-alpha.12 — July 9, 2025
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.5.0-alpha.11. See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#050-alpha11--july-8-2025) for details.

# 0.5.0-alpha.11 — May 19, 2025
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.5.0-alpha.10. See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#050-alpha10--may-19-2025) for details.

# 0.5.0-alpha.10 — March 24, 2025
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.5.0-alpha.9. See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#050-alpha9--march-24) for details.

# 0.5.0-alpha.8 — October 29, 2024
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.5.0-alpha.8. See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#050-alpha8--october-29-2024) for details.

# 0.5.0-alpha.7 — July 26, 2024
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.5.0-alpha.7. See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#050-alpha7--july-25-2024) for details.

# 0.4.0-alpha.3 — June 2, 2023
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.4.0-alpha.3. See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#040-alpha3--may-30-2023) for details.

## 0.3.0 - March 28, 2023
- Pick up [Markdown Language Service](https://github.com/microsoft/vscode-markdown-languageservice) 0.3.0. See [CHANGELOG](https://github.com/microsoft/vscode-markdown-languageservice/blob/main/CHANGELOG.md#030--march-16-2023) for details.
