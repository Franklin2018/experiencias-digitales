export class ChallengeCompletedEvent {
  constructor(
    public readonly challengeId: string,
    public readonly contentId: string,
    public readonly completedAt: Date = new Date(),
  ) {}
}
