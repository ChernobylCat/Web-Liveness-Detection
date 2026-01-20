pub struct EmaFilter {
    alpha: f32,
    value: f32,
    initialized: bool,
}

impl EmaFilter {
    pub fn new(alpha: f32) -> Self {
        Self {
            alpha,
            value: 0.0,
            initialized: false,
        }
    }

    pub fn update(&mut self, new_val: f32) -> f32 {
        if !self.initialized {
            self.value = new_val;
            self.initialized = true;
        } else {
            self.value = self.alpha * new_val + (1.0 - self.alpha) * self.value;
        }
        self.value
    }
    
    pub fn value(&self) -> f32 {
        self.value
    }

    pub fn reset(&mut self) {
        self.initialized = false;
        self.value = 0.0;
    }
}

pub struct JitterDetector {
    // Detects if the signal is *too* stable (photo spoof) or *too* noisy.
    history: Vec<f32>,
    capacity: usize,
}

impl JitterDetector {
    pub fn new(capacity: usize) -> Self {
        Self {
            history: Vec::with_capacity(capacity),
            capacity,
        }
    }

    pub fn add(&mut self, val: f32) {
        if self.history.len() >= self.capacity {
            self.history.remove(0);
        }
        self.history.push(val);
    }

    pub fn is_static(&self, threshold: f32) -> bool {
        if self.history.len() < self.capacity {
            return false;
        }
        
        // Calculate Standard Deviation
        let mean: f32 = self.history.iter().sum::<f32>() / self.history.len() as f32;
        let variance: f32 = self.history.iter()
            .map(|&x| (x - mean).powi(2))
            .sum::<f32>() / self.history.len() as f32;
            
        // If variance is excessively low, it's likely a static image
        variance < threshold
    }
}
