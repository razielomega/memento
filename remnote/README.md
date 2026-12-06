# Memento JSON Sync

An unlisted personal utility plugin that recursively resolves a focused Rem tree (including child Rems and inline references) into JSON for personal read-only use in Memento Database.

## External Data Transfer & Privacy Disclosure

* **Destination:** Data is sent via HTTPS POST to a private Google Apps Script Web App endpoint configured directly in the plugin source code.
* **Who Controls It:** The endpoint and the resulting Google Drive JSON file are owned, hosted, and controlled solely by the plugin author/user. No third-party servers or external services receive this data.
* **What Data Is Sent:** The plugin transmits the focused Rem's ID, plain-text content, nested descendant Rems, and recursively resolved referenced Rems (`[[links]]`).
* **When Uploading Happens:** Uploading occurs strictly on demand when the user manually triggers the **Sync Focused Rem Tree to Online JSON** command from the command palette or slash menu. No background syncing or automatic data collection takes place.