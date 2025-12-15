export enum AnimationState {
  INTRO = 0,        // Show Riddle Text
  SETUP = 1,        // Show "座" and "占"
  DECONSTRUCT = 2,  // Remove "坐" from "座"
  MERGE = 3,        // Move "占" into "广"
  REVEAL = 4        // Final "店" and Explanation
}

export interface ControlProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onReplay: () => void;
  disabled?: boolean;
}