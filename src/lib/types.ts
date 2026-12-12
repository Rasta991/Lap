export type Phase =
  | 'desk'
  | 'opening'
  | 'boot'
  | 'desktop'
  | 'terminal';

export type TerminalStage =
  | 'password'
  | 'encrypting'
  | 'granted'
  | 'target'
  | 'scan'
  | 'analyze'
  | 'encrypt-sim'
  | 'ready'
  | 'final';

export interface ExperienceProps {
  onComplete?: () => void;
}
