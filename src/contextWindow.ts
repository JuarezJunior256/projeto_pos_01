import { IMessage } from "./utils/type";

export class ContextWindow {
  private history: IMessage[] = [];

  constructor(private readonly maxHistoryLength: number = 10) {}

  addUserMessage(content: string) {
    this.history.push({ role: "user", content });
    this.slidingWindow();
  }

  addAssistantMessage(content: string) {
    this.history.push({ role: "assistant", content });
    this.slidingWindow();
  }

  getMessages(): IMessage[] {
    return this.history;
  }

  private slidingWindow(): IMessage[] {
    const limit = this.maxHistoryLength * 2; // Each user message is followed by an assistant message
    if (this.history.length > limit) {
      this.history = this.history.slice(-limit);
    }
    return this.history;
  }
}
