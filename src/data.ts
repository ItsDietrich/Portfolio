// All editable content lives here.

// Your portrait: put the file in /public (e.g. public/me.jpg) and set './me.jpg'.
// Empty string shows a placeholder. Portrait orientation (4:5) works best.
export const photo = ''

export type Project = {
  title: string
  summary: string
  tags: string[]
  image?: string // put files in /public and use e.g. './shake-table.jpg'
  source?: string // repo URL
  live?: string // demo URL
}

// Add projects here. Empty slots render as placeholders.
export const projects: Project[] = []
export const SLOTS = 4

export type PinGroup = { name: string; side: 'L' | 'R'; items: string[] }

export const stack: PinGroup[] = [
  { name: 'Embedded / Firmware', side: 'L', items: ['C', 'C++', 'FreeRTOS', 'GPIO', 'I²C', 'SPI', 'UART', 'PWM', 'Interrupts'] },
  { name: 'IoT / Hardware', side: 'L', items: ['ESP32', 'STM32', 'Raspberry Pi', 'MQTT', 'Sensors & actuators'] },
  { name: 'Edge AI / CV', side: 'R', items: ['OpenCV', 'PyTorch', 'TensorFlow', 'MobileNetV2', 'On-device inference'] },
  { name: 'Robotics / Control', side: 'R', items: ['PID', 'Stepper motors', 'IMU fusion'] },
  { name: 'Software', side: 'R', items: ['Python', 'Flask', 'SQL', 'Docker', 'Git'] },
]

// href: null shows the row as "Coming soon".
export const contacts: { label: string; value: string; href: string | null }[] = [
  { label: 'GitHub', value: 'github.com/ItsDietrich', href: 'https://github.com/ItsDietrich' },
  { label: 'Email', value: '', href: null },
  { label: 'LinkedIn', value: '', href: null },
]
