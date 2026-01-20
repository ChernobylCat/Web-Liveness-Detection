use nalgebra::{Point3, Vector3};
use crate::types::HeadPose;

// MediaPipe FaceMesh indices
const NOSE_TIP: usize = 1;
const CHIN: usize = 152;
const LEFT_EYE_CORNER: usize = 33;
const RIGHT_EYE_CORNER: usize = 263;
const LEFT_HEAD_SIDE: usize = 234;
const RIGHT_HEAD_SIDE: usize = 454;

const LEFT_EYE_INDICES: [usize; 6] = [33, 160, 158, 133, 153, 144];
const RIGHT_EYE_INDICES: [usize; 6] = [362, 385, 387, 263, 373, 380];

pub struct FaceCalculator;

impl FaceCalculator {
    /// Calculate Eye Aspect Ratio (EAR) for a single eye.
    /// EAR = (|p2-p6| + |p3-p5|) / (2 * |p1-p4|)
    pub fn calculate_ear(landmarks: &[f32], indices: &[usize; 6]) -> f32 {
        let get_point = |idx: usize| -> Point3<f32> {
            Point3::new(
                landmarks[idx * 3],
                landmarks[idx * 3 + 1],
                landmarks[idx * 3 + 2],
            )
        };

        let p1 = get_point(indices[0]);
        let p2 = get_point(indices[1]);
        let p3 = get_point(indices[2]);
        let p4 = get_point(indices[3]);
        let p5 = get_point(indices[4]);
        let p6 = get_point(indices[5]);

        let v_dist1 = nalgebra::distance(&p2, &p6);
        let v_dist2 = nalgebra::distance(&p3, &p5);
        let h_dist = nalgebra::distance(&p1, &p4);

        if h_dist == 0.0 {
            return 0.0;
        }

        (v_dist1 + v_dist2) / (2.0 * h_dist)
    }

    /// Calculate combined EAR.
    pub fn calculate_avg_ear(landmarks: &[f32]) -> (f32, f32, f32) {
        let left = Self::calculate_ear(landmarks, &LEFT_EYE_INDICES);
        let right = Self::calculate_ear(landmarks, &RIGHT_EYE_INDICES);
        (left, right, (left + right) / 2.0)
    }

    /// Estimate Head Pose (Yaw, Pitch, Roll) using a geometric approximation.
    /// Fast and robust for liveness challenges.
    pub fn calculate_pose(landmarks: &[f32]) -> HeadPose {
        let get_vec = |idx: usize| -> Vector3<f32> {
            Vector3::new(
                landmarks[idx * 3],
                landmarks[idx * 3 + 1],
                landmarks[idx * 3 + 2],
            )
        };

        let nose = get_vec(NOSE_TIP);
        // let chin = get_vec(CHIN);
        let left_eye = get_vec(LEFT_EYE_CORNER);
        let right_eye = get_vec(RIGHT_EYE_CORNER);
        let left_side = get_vec(LEFT_HEAD_SIDE);
        let right_side = get_vec(RIGHT_HEAD_SIDE);

        // Face Width (used for normalization)
        let face_width = nalgebra::distance(&Point3::from(left_side), &Point3::from(right_side));
        
        // Midpoint between eyes
        let mid_eye = (left_eye + right_eye) / 2.0;

        // Yaw: Deviation of nose from eye midpoint (Horizontal)
        // Normalized by face width to be scale-invariant
        let yaw = (nose.x - mid_eye.x) / face_width * 2.5; // Multiplier tuned for sensitivity

        // Pitch: Deviation of nose from eye midpoint (Vertical) relative to face height approximation
        // Basic approx using eyes level vs nose
        let pitch = (nose.y - mid_eye.y) / face_width * 2.0; 

        // Roll: Angle of the eye line
        let delta_y = right_eye.y - left_eye.y;
        let delta_x = right_eye.x - left_eye.x;
        // Note: Y coordinates might be inverted depending on MP output (usually Y increases downwards)
        // If Y is down, then right_eye.y > left_eye.y means right eye is lower, meaning tilt right.
        let roll = delta_y.atan2(delta_x);

        HeadPose { pitch, yaw, roll }
    }
}
