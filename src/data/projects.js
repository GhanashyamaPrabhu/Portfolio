export const projects = [
  {
    id: 1,
    title: 'Context-Criticality-Aware Robot Communication',
    description:
      'Research system enabling mobile robots to detect hazards and communicate them with context-sensitive urgency. Uses BLIP for scene understanding and GPT-4 for contextual risk reasoning — evaluated if an object is actually dangerous given its context. Validated across 60+ runs at NYU ASAS Labs.',
    tags: ['ROS1', 'BLIP', 'GPT-4', 'Jetson Nano', 'RealSense', 'LiDAR'],
    github: 'https://github.com/GhanashyamaPrabhu/Context-Criticality-Aware-Mobile-Robot-Communication',
    image: '/portfolio/context_robot.jpg',
    imagePosition: 'center 55%',
    video: null,
    featured: true,
  },
  {
    id: 2,
    title: 'ARIA – Adaptive Road Intelligence Assistant',
    description:
      'Fully offline, GPU-accelerated vehicle safety system on NVIDIA Jetson Orin Nano. Runs YOLOv8n (TensorRT FP16 @ ~15 FPS) for real-time pedestrian/obstacle detection, depth-based safety zone classification, Phi-3.5 Mini LLM for driving instructions, and Piper TTS voice alerts — zero cloud dependency.',
    tags: ['Jetson Orin Nano', 'TensorRT', 'YOLOv8', 'Phi-3.5 Mini', 'ROS2', 'Edge AI'],
    github: 'https://github.com/GhanashyamaPrabhu/Vehicle-Safety---ARIA-Adaptive-Road-intelligence-Assistant',
    image: null,
    video: null,
    featured: true,
  },
  {
    id: 3,
    title: 'SCARA Drawing Robot',
    description:
      'Robotic drawing system that converts input images to physical pen drawings using a 2-DOF SCARA arm. Pipeline extracts image paths, transforms coordinates to robot workspace, computes inverse kinematics, and sends stepper motor commands via Arduino.',
    tags: ['Python', 'Arduino', 'Inverse Kinematics', 'Stepper Motor', 'Motion Planning'],
    github: 'https://github.com/GhanashyamaPrabhu/SCARA-Drawer',
    image: null,
    video: null,
    featured: false,
  },
  {
    id: 4,
    title: 'VLA Scene Classifier – Autonomous Vehicle Perception',
    description:
      'Real-time scene classification pipeline for autonomous vehicles using YOLOv8 and Claude Vision API. Streams live RGB-D data via ROS 2, runs local object detection, and queries Claude claude-opus-4-5 every ~1s for high-level scene understanding including road conditions, hazards, and recommended driving actions.',
    tags: ['ROS2', 'YOLOv8', 'Claude Vision', 'Orbbec Femto Bolt', 'Python'],
    github: 'https://github.com/GhanashyamaPrabhu/VLA-Scene-Classifier',
    image: null,
    video: null,
    featured: true,
  },
  {
    id: 5,
    title: 'Unitree Go2 – Reinforcement Learning Locomotion',
    description:
      'RL-based quadruped walking policy for the Unitree Go2 robot trained in NVIDIA Isaac Lab using PPO. Applied reward shaping for posture stabilization, foot clearance, slip minimization, and smooth actions with domain randomization for sim-to-real transfer. Trained on NYU Greene HPC cluster.',
    tags: ['Isaac Lab', 'PPO', 'Python', 'SLURM', 'NVIDIA GPU', 'Sim-to-Real'],
    github: 'https://github.com/GhanashyamaPrabhu/rob6323_go2_project',
    image: null,
    video: null,
    featured: false,
  },
  {
    id: 6,
    title: 'Autonomous Mobile Robot – LQR & MRAC Control',
    description:
      'Full modeling, control, and motion planning framework for an Ackermann-steering AMR. Implements LQR for optimal state feedback and Model Reference Adaptive Control (MRAC) for handling parameter uncertainty. Includes trajectory tracking, stability analysis, and constraint-aware obstacle avoidance.',
    tags: ['MATLAB', 'LQR', 'MRAC', 'Ackermann Steering', 'Trajectory Optimization'],
    github: 'https://github.com/GhanashyamaPrabhu/Autonomous-Mobile-Robot',
    image: null,
    video: null,
    featured: false,
  },
  {
    id: 7,
    title: 'F1 Telemetry Analytics Platform',
    description:
      'Python data platform using the FastF1 API for engineering-grade Formula 1 analysis. Covers race pace comparison, tire strategy visualization, corner performance deltas, tire degradation regression, and an interactive driver comparison dashboard — workflows used by real F1 race engineers.',
    tags: ['Python', 'FastF1', 'Pandas', 'Matplotlib', 'Streamlit', 'Data Science'],
    github: 'https://github.com/GhanashyamaPrabhu/F1-Telemetry-Analytics',
    image: '/portfolio/track_speed_map.png',
    video: null,
    featured: false,
  },
  {
    id: 8,
    title: 'Femto Bolt VLA – Embodied AI Safety Robot',
    description:
      'End-to-end embodied AI perception pipeline using Orbbec Femto Bolt 3D camera. Combines BLIP scene captioning, YOLOv8 object detection, and rule-based safety reasoning to produce spoken alerts like "Warning — a person is approaching the vehicle." Demonstrates full VLA perception loop.',
    tags: ['BLIP', 'YOLOv8', 'PyTorch', 'OpenCV', 'TTS', 'Embodied AI'],
    github: 'https://github.com/GhanashyamaPrabhu/femto-bolt-vla-robot',
    image: '/portfolio/femto_bolt.jpg',
    imagePosition: 'center center',
    video: null,
    featured: false,
  },
];

export const skills = [
  {
    category: 'Languages',
    items: ['Python', 'C', 'Embedded C', 'C++', 'MATLAB'],
  },
  {
    category: 'Robotics & Control',
    items: ['ROS / ROS2', 'Isaac Lab (Isaac Sim)', 'SLAM', 'LQR', 'MRAC', 'PPO / RL', 'Sim-to-Real', 'Kinematics'],
  },
  {
    category: 'AI & Perception',
    items: ['PyTorch', 'YOLOv8', 'BLIP', 'Vision-Language Models', 'TensorRT', 'OpenCV', 'HuggingFace', 'Claude API'],
  },
  {
    category: 'Hardware & Edge',
    items: ['NVIDIA Jetson', 'Raspberry Pi', 'Arduino', 'Orbbec Femto Bolt', 'Intel RealSense', 'STM32', 'LiDAR'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Linux', 'Git', 'Docker', 'SLURM / HPC', 'TensorBoard', 'Streamlit', 'Gazebo'],
  },
];
