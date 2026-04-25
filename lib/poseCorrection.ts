import { Keypoint } from './poseDetection';

export interface PoseFeedback {
  isCorrect: boolean;
  message: string;
  score: number;
}

export interface JointAngle {
  name: string;
  angle: number;
}

// Helper to calculate angle between 3 points (B is the vertex)
function calculateAngle(a: Keypoint, b: Keypoint, c: Keypoint): number {
  const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let angle = Math.abs((radians * 180.0) / Math.PI);
  if (angle > 180.0) angle = 360 - angle;
  return angle;
}

export function validatePose(poseName: string, keypoints: Keypoint[]): PoseFeedback {
  const kp = (name: string) => keypoints.find((k) => k.name === name);

  switch (poseName) {
    case 'Tree Pose': {
      const leftHip = kp('left_hip');
      const leftKnee = kp('left_knee');
      const leftAnkle = kp('left_ankle');
      const rightAnkle = kp('right_ankle');

      if (!leftHip || !leftKnee || !leftAnkle || !rightAnkle) {
        return { isCorrect: false, message: 'Stand where the camera can see your full body', score: 0 };
      }

      // Check if one leg is bent (Tree Pose simplified check)
      const leftKneeAngle = calculateAngle(leftHip, leftKnee, leftAnkle);
      const isOneLegUp = Math.abs(leftAnkle.y - rightAnkle.y) > 50;

      if (!isOneLegUp) {
        return { isCorrect: false, message: 'Lift one leg and place your foot on your inner thigh', score: 40 };
      }

      if (leftKneeAngle > 160) {
        return { isCorrect: false, message: 'Bend your lifted knee outwards', score: 60 };
      }

      return { isCorrect: true, message: 'Perfect Tree Pose! Keep your balance.', score: 95 };
    }

    case 'Warrior II': {
      const leftShoulder = kp('left_shoulder');
      const leftElbow = kp('left_elbow');
      const leftWrist = kp('left_wrist');
      const rightShoulder = kp('right_shoulder');
      const rightElbow = kp('right_elbow');
      const rightWrist = kp('right_wrist');

      if (!leftShoulder || !leftElbow || !leftWrist || !rightShoulder || !rightElbow || !rightWrist) {
        return { isCorrect: false, message: 'Visible arms are required for Warrior II', score: 0 };
      }

      const leftArmAngle = calculateAngle(leftShoulder, leftElbow, leftWrist);
      const rightArmAngle = calculateAngle(rightShoulder, rightElbow, rightWrist);

      if (leftArmAngle < 150 || rightArmAngle < 150) {
        return { isCorrect: false, message: 'Keep your arms straight and parallel to the ground', score: 50 };
      }

      return { isCorrect: true, message: 'Strong Warrior! Feel the power in your stance.', score: 90 };
    }

    default:
      return { isCorrect: false, message: 'Selecting pose...', score: 0 };
  }
}
