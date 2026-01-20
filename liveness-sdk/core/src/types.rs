use serde::Serialize;

#[derive(Debug, Clone, Copy, Serialize)]
pub struct HeadPose {
    pub pitch: f32, // Up/Down
    pub yaw: f32,   // Left/Right
    pub roll: f32,  // Tilt
}

#[derive(Debug, Clone, Copy, Serialize)]
pub struct FaceGeometry {
    pub ear_left: f32,
    pub ear_right: f32,
    pub ear_avg: f32,
    pub pose: HeadPose,
    pub face_width: f32, // Used for normalization
}

#[derive(Debug, Clone, Serialize)]
pub enum Challenge {
    Blink,
    TurnLeft,
    TurnRight,
    Smile,
}

#[derive(Debug, Clone, Serialize, PartialEq)]
pub enum LivenessState {
    Idle,
    WaitingForFace,
    Challenge(Challenge),
    Analysing,
    Success,
    Failed(String),
}

#[derive(Debug, Clone, Serialize)]
pub struct LivenessResult {
    pub state: LivenessState,
    pub instruction: String,
    pub progress: f32, // 0.0 to 1.0 for UI progress bar
    pub geometry: Option<FaceGeometry>, // For debugging
}
