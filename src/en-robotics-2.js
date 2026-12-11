// en-robotics — deepen
QB["en-robotics"] = (QB["en-robotics"] || []).concat([
[
"Kinematics",
"Explain forward and inverse kinematics.",
"**Why they ask:** fundamentals.\n\n**Answer:**\n\"Forward kinematics calculates the end-effector position from joint angles; inverse kinematics finds joint angles to reach a desired position, which may have multiple or no solutions.\"\n\nTip: Multiple solutions.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What is a singularity?",
"A configuration where the robot loses a degree of freedom."
]
}
],
[
"ROS",
"What experience do you have with ROS?",
"**Why they ask:** tools.\n\n**Answer:**\n\"Building nodes, topics, services, using tools like RViz and Gazebo, and ROS 2 for production systems.\"\n\nTip: ROS 2.",
"B",
"M",
null,
{
"f": [
"Why ROS 2 over ROS 1?",
"Better real-time support, security and multi-robot communication."
]
}
],
[
"Perception",
"How do robots perceive their environment?",
"**Why they ask:** perception.\n\n**Answer:**\n\"Cameras, lidar, depth sensors and IMUs, with sensor fusion and algorithms for localization and mapping like SLAM.\"\n\nTip: Sensor fusion.",
"D",
"M",
null,
{
"f": [
"What is SLAM?",
"Simultaneous localization and mapping."
]
}
],
[
"Safety",
"How do you make robots safe around people?",
"**Why they ask:** safety.\n\n**Answer:**\n\"Risk assessment, safety-rated controllers, speed and separation monitoring, force limiting for cobots, and standards like ISO 10218.\"\n\nTip: ISO 10218.",
"B",
"M",
null,
{
"f": [
"What is a cobot?",
"A collaborative robot designed to work near people."
]
}
]
]);
