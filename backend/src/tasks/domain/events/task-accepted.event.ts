export class TaskAcceptedEvent {
  constructor(
    public readonly taskId: string,
    public readonly contentId: string,
    public readonly experienceId: string,
  ) {}
}
