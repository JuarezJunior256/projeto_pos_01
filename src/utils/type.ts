type IMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export { IMessage };
