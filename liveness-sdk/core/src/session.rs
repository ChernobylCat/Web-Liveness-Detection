use crate::types::{LivenessState, Challenge, FaceGeometry, LivenessResult};
use crate::filters::EmaFilter;
use rand::seq::SliceRandom;
use getrandom;

pub struct LivenessSession {
    state: LivenessState,
    challenge_queue: Vec<Challenge>,
    current_challenge_index: usize,
    last_state_change: f64, // timestamp ms
    
    // Filters
    ear_filter: EmaFilter,
    
    // Thresholds
    blink_threshold: f32, // EAR < 0.2
    yaw_threshold: f32,   // abs(yaw) > 0.4
}

impl LivenessSession {
    pub fn new() -> Self {
        // Pre-generate a random sequence of challenges
        let mut rng = rand::rngs::OsRng; // Wasm-compatible via getrandom
        let possible_challenges = vec![
            Challenge::Blink,
            Challenge::TurnLeft,
            Challenge::TurnRight,
            // Challenge::Smile, // Optional
        ];
        
        // Simple random selection manually if rand crate is too heavy, 
        // but here we use rand with getrandom feature.
        // For simplicity/weight, let's just pick 3 random ones.
        // Note: rand crate adds size. Minimal approach: use getrandom to pick bytes and modulo.
        
        let mut queue = Vec::new();
        let mut buf = [0u8; 3];
        getrandom::getrandom(&mut buf).unwrap_or(());
        
        for &byte in buf.iter() {
            let idx = (byte as usize) % possible_challenges.len();
            queue.push(possible_challenges[idx].clone());
        }
        
        // Ensure at least one Blink
        if !queue.contains(&Challenge::Blink) {
            queue[0] = Challenge::Blink;
        }

        Self {
            state: LivenessState::Idle,
            challenge_queue: queue,
            current_challenge_index: 0,
            last_state_change: 0.0,
            ear_filter: EmaFilter::new(0.5), // Valid alpha?
            blink_threshold: 0.25,
            yaw_threshold: 0.5,
        }
    }

    pub fn process(&mut self, geometry: &FaceGeometry, timestamp: f64) -> LivenessResult {
        let smoothed_ear = self.ear_filter.update(geometry.ear_avg);
        
        match &self.state {
            LivenessState::Idle => {
                // Determine next state
                self.state = LivenessState::WaitingForFace;
                self.last_state_change = timestamp;
            }
            LivenessState::WaitingForFace => {
                // If face is present/centered (implied by geometry existing), start first challenge
                // In real app, check if face_width > expected
                self.transition_to_next_challenge(timestamp);
            }
            LivenessState::Challenge(challenge) => {
                let passed = match challenge {
                    Challenge::Blink => smoothed_ear < self.blink_threshold,
                    Challenge::TurnLeft => geometry.pose.yaw < -self.yaw_threshold, // Check sign
                    Challenge::TurnRight => geometry.pose.yaw > self.yaw_threshold,
                    Challenge::Smile => false, // TODO
                };

                if passed {
                    // Move to Next Challenge
                    self.current_challenge_index += 1;
                    if self.current_challenge_index >= self.challenge_queue.len() {
                        self.state = LivenessState::Success;
                    } else {
                        // Small verifying delay?
                         self.transition_to_next_challenge(timestamp);
                    }
                }
                
                // Timeout check?
                if timestamp - self.last_state_change > 10000.0 { // 10s timeout
                     self.state = LivenessState::Failed("Timeout".to_string());
                }
            }
            _ => {}
        }

        LivenessResult {
            state: self.state.clone(),
            instruction: self.get_instruction(),
            progress: self.current_challenge_index as f32 / self.challenge_queue.len() as f32,
            geometry: Some(*geometry),
        }
    }
    
    fn transition_to_next_challenge(&mut self, timestamp: f64) {
         if self.current_challenge_index < self.challenge_queue.len() {
              self.state = LivenessState::Challenge(self.challenge_queue[self.current_challenge_index].clone());
              self.last_state_change = timestamp;
         }
    }
    
    fn get_instruction(&self) -> String {
        match &self.state {
             LivenessState::Idle => "Initializing...".to_string(),
             LivenessState::WaitingForFace => "Position your face in the circle".to_string(),
             LivenessState::Challenge(c) => match c {
                 Challenge::Blink => "Blink your eyes".to_string(),
                 Challenge::TurnLeft => "Turn your head Left".to_string(),
                 Challenge::TurnRight => "Turn your head Right".to_string(),
                 Challenge::Smile => "Smile!".to_string(),
             },
             LivenessState::Success => "Verification Complete".to_string(),
             LivenessState::Failed(r) => format!("Failed: {}", r),
             _ => "".to_string(),
        }
    }
}
