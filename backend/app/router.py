KEYWORDS = {
    "email_summarizer": ["email", "emails", "inbox", "unread", "mail"],
    "server_monitor": ["server", "cpu", "ram", "disk", "health", "temperature"],
    "github_summarizer": ["github", "issue", "issues", "pull request", "pr", "repo"],
    "notification_sender": ["notify", "notification", "alert", "telegram", "discord", "message"],
}


def route(command):
    text = command.lower()
    for workflow, words in KEYWORDS.items():
        if any(word in text for word in words):
            return workflow
    return None
