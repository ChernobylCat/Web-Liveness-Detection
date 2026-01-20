use wasm_bindgen::prelude::*;
use crate::geometry::FaceCalculator;
use crate::session::LivenessSession;
use crate::types::FaceGeometry;
use std::sync::Mutex;

mod geometry;
mod types;
mod filters;
mod session;

#[cfg(feature = "wee_alloc")]
#[global_allocator]
static ALLOC: wee_alloc::WeeAlloc = wee_alloc::WeeAlloc::INIT;

// Static buffer for zero-copy data transfer
// 478 landmarks * 3 coords (x,y,z)
const LANDMARK_COUNT: usize = 478;
static mut LANDMARKS_BUFFER: [f32; LANDMARK_COUNT * 3] = [0.0; LANDMARK_COUNT * 3];

// Singleton Session (not thread-safe but WASM is single threaded usually)
static mut SESSION: Option<LivenessSession> = None;

#[wasm_bindgen]
pub fn get_landmark_buffer_ptr() -> *const f32 {
    unsafe { LANDMARKS_BUFFER.as_ptr() }
}

#[wasm_bindgen]
pub fn init_session() {
    unsafe {
        SESSION = Some(LivenessSession::new());
    }
}

#[wasm_bindgen]
pub fn process_frame(timestamp_ms: f64) -> JsValue {
    unsafe {
        if SESSION.is_none() {
            init_session();
        }
        
        let session = SESSION.as_mut().unwrap();
        
        // Create slice from raw buffer
        let landmarks: &[f32] = &LANDMARKS_BUFFER;
        
        // 1. Calculate Geometry
        let (ear_l, ear_r, ear_avg) = FaceCalculator::calculate_avg_ear(landmarks);
        let pose = FaceCalculator::calculate_pose(landmarks);
        
        let geometry = FaceGeometry {
            ear_left: ear_l,
            ear_right: ear_r,
            ear_avg,
            pose,
            face_width: 1.0, // TODO: Calc real width
        };
        
        // 2. Update Session
        let result = session.process(&geometry, timestamp_ms);
        
        serde_wasm_bindgen::to_value(&result).unwrap()
    }
}
