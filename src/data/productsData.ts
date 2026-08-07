import { Scale, Monitor, Printer, Wifi, Code, Shield, Clock, DollarSign, Video, ParkingCircle } from "lucide-react";
import hangingScaleFront from "@/assets/products/hanging-scale-front.jpg";
import hangingScaleSide from "@/assets/products/hanging-scale-side.jpg";
import hangingScaleDetail from "@/assets/products/hanging-scale-detail.jpg";
import weighingEquipment from "@/assets/weighing-equipment.jpg";
import indicatorFront from "@/assets/products/indicator-front.jpg";
import indicatorBack from "@/assets/products/indicator-back.jpg";
import printerFront from "@/assets/products/printer-front.jpg";
import printerSide from "@/assets/products/printer-side.jpg";
import cctvCameraImg from "@/assets/products/cctv-camera.jpg";
import barcodeScannerImg from "@/assets/products/barcode-scanner.jpg";
import palletTruckScale from "@/assets/products/pallet-truck-scale.jpg";
import platformScale from "@/assets/products/platform-scale.jpg";
import electronicScale from "@/assets/products/electronic-scale.jpg";
import palletWeighing from "@/assets/products/pallet-weighing.jpg";
import weighspringSoftware from "@/assets/products/weighspring-software.jpg";
import timespringSoftware from "@/assets/products/timespring-software.jpg";
import payrollspringSoftware from "@/assets/products/payrollspring-software.jpg";
import secuspringSoftware from "@/assets/products/secuspring-software.jpg";
import safetyspringSoftware from "@/assets/products/safetyspring-software.jpg";
import parkspringSoftware from "@/assets/products/parkspring-software.jpg";

import androidPosImg from "@/assets/products/android-pos.jpg";
import networkEquipmentImg from "@/assets/products/network-equipment.jpg";
import accessoriesImg from "@/assets/products/accessories.jpg";
import cctvDomeImg from "@/assets/products/cctv-dome.jpg";
import cctvBulletImg from "@/assets/products/cctv-bullet.jpg";
import cctvPtzImg from "@/assets/products/cctv-ptz.jpg";
import cctvNvrImg from "@/assets/products/cctv-nvr.jpg";
import laptopImg from "@/assets/products/laptop.jpg";
import desktopPcImg from "@/assets/products/desktop-pc.jpg";
import allInOnePcImg from "@/assets/products/all-in-one-pc.jpg";
import cablesAdaptersImg from "@/assets/products/cables-adapters.jpg";
import upsUnitImg from "@/assets/products/ups-unit.jpg";
import mountsStandsImg from "@/assets/products/mounts-stands.jpg";
import wirelessScannerImg from "@/assets/products/wireless-scanner.jpg";
import documentScannerImg from "@/assets/products/document-scanner.jpg";
import fixedScannerImg from "@/assets/products/fixed-scanner.jpg";
import laserPrinterImg from "@/assets/products/laser-printer.jpg";
import labelPrinterImg from "@/assets/products/label-printer.jpg";
import receiptPrinterImg from "@/assets/products/receipt-printer.jpg";
import windowsPosImg from "@/assets/products/windows-pos.jpg";
import cashDrawerImg from "@/assets/products/cash-drawer.jpg";
import wifiAccessPointImg from "@/assets/products/wifi-access-point.jpg";
import networkSwitchImg from "@/assets/products/network-switch.jpg";
import serverRackImg from "@/assets/products/server-rack.jpg";

export interface Product {
  slug: string;
  name: string;
  category: string;
  categoryUrl: string;
  subcategory?: string;
  capacity?: string;
  subtitle?: string;
  description: string;
  specifications: string[];
  features?: string[];
  highlights?: string[];
  image?: string;
  images?: string[];
  icon: any;
  price?: number;
  priceLabel?: string;
}

export const productsData: Product[] = [
  // Weighing Equipment
  {
    slug: "ocs-sb1-hanging-scale",
    name: "OCS SB1 Hanging Scale",
    category: "Weighing Equipment",
    categoryUrl: "/products/weighing-equipment",
    capacity: "Up to 2000 kg",
    price: 45000,
    description: "Heavy-duty hanging scale with wireless connectivity and high-precision load cell technology.",
    icon: Scale,
    images: [hangingScaleFront, hangingScaleSide, hangingScaleDetail, weighingEquipment],
    highlights: [
      "Wireless connectivity up to 100m range",
      "High-precision load cell technology",
      "IP65 waterproof rating for harsh environments",
      "100+ hours battery life"
    ],
    specifications: [
      "Capacity: 2000 kg",
      "Accuracy: ±0.1%",
      "Display: LED with backlight",
      "Battery life: 100+ hours",
      "Wireless range: 100m",
      "IP Rating: IP65",
      "Operating Temperature: -10°C to 40°C",
      "Material: Aluminum alloy housing"
    ]
  },
  {
    slug: "ss-indicator-bluetooth",
    name: "SS Indicator with Bluetooth",
    category: "Weighing Equipment",
    categoryUrl: "/products/weighing-equipment",
    capacity: "Digital weighing indicator",
    price: 18500,
    description: "Stainless steel indicator with Bluetooth connectivity for seamless data transfer.",
    icon: Scale,
    images: [indicatorFront, indicatorBack, weighingEquipment],
    highlights: [
      "Bluetooth 5.0 for wireless data transfer",
      "Corrosion-resistant stainless steel",
      "Multiple unit conversions",
      "Data logging capability"
    ],
    specifications: [
      "Connectivity: Bluetooth 5.0",
      "Construction: Stainless steel 304",
      "Display: Large LCD backlit",
      "Units: kg, lb, g, oz",
      "Data Logging: Up to 10,000 records",
      "Battery: Rechargeable Li-ion",
      "Dimensions: 250x180x80mm",
      "Power Supply: AC/DC adapter included"
    ]
  },
  {
    slug: "scs-pallet-truck-scale",
    name: "SCS Pallet Truck Scale",
    category: "Weighing Equipment",
    categoryUrl: "/products/weighing-equipment",
    capacity: "Up to 3000 kg",
    price: 120000,
    description: "Portable pallet truck with integrated weighing system for on-the-go measurements.",
    icon: Scale,
    images: [palletTruckScale, weighingEquipment],
    highlights: [
      "Mobile weighing solution",
      "Easy-to-read digital display",
      "Tare function for net weight",
      "Durable steel construction"
    ],
    specifications: [
      "Capacity: 3000 kg",
      "Division: 1 kg",
      "Fork length: 1150 mm",
      "Fork width: 550 mm",
      "Display: Digital LED",
      "Functions: Tare, Hold, Accumulate",
      "Wheel Material: Polyurethane",
      "Certification: CE approved"
    ]
  },
  {
    slug: "checkered-plate-platform-scale",
    name: "Checkered Plate Platform Scale",
    category: "Weighing Equipment",
    categoryUrl: "/products/weighing-equipment",
    capacity: "Up to 5000 kg",
    price: 185000,
    description: "Heavy-duty platform scale with anti-slip checkered plate surface.",
    icon: Scale,
    images: [platformScale, weighingEquipment],
    highlights: [
      "Anti-slip checkered plate surface",
      "Includes loading ramp",
      "Stainless steel load cells",
      "High accuracy for industrial use"
    ],
    specifications: [
      "Capacity: 5000 kg",
      "Platform size: 1500x1500 mm",
      "Accuracy: ±20 g",
      "Surface: Checkered plate",
      "Ramp: Included",
      "Load Cells: 4x Stainless steel",
      "Indicator: Separate digital display",
      "Material: Mild steel painted"
    ]
  },
  {
    slug: "electronic-platform-scale",
    name: "Electronic Platform Scale",
    category: "Weighing Equipment",
    categoryUrl: "/products/weighing-equipment",
    capacity: "Various capacities",
    price: 35000,
    description: "Versatile electronic platform scale suitable for commercial and industrial applications.",
    icon: Scale,
    images: [electronicScale, weighingEquipment],
    highlights: [
      "Multiple capacity options available",
      "RS232/USB connectivity",
      "Overload protection",
      "Easy calibration"
    ],
    specifications: [
      "Capacities: 500kg, 1000kg, 2000kg, 3000kg",
      "Precision: High-precision sensors",
      "Display: Large digital LED",
      "Functions: Tare, Zero, Hold",
      "Protection: Overload indicator",
      "Connectivity: RS232/USB",
      "Power: AC adapter or battery",
      "Warranty: 2 years"
    ]
  },
  {
    slug: "pallet-weighing-scale",
    name: "Pallet Weighing Scale",
    category: "Weighing Equipment",
    categoryUrl: "/products/weighing-equipment",
    capacity: "Up to 10000 kg",
    price: 250000,
    description: "Industrial-grade pallet weighing system with advanced load cell technology.",
    icon: Scale,
    images: [palletWeighing, weighingEquipment],
    highlights: [
      "Heavy-duty 10-ton capacity",
      "IP68 waterproof load cells",
      "Remote display option",
      "Printer compatible"
    ],
    specifications: [
      "Capacity: 10000 kg",
      "Division: 5 kg",
      "Platform: 1500x1500 mm",
      "Load Cells: IP68 waterproof",
      "Display: Remote option available",
      "Printer: Thermal printer compatible",
      "Certification: Trade approved",
      "Installation: Professional required"
    ]
  },

  // Software Products
  {
    slug: "weighspring",
    name: "Weighspring",
    category: "Software Solutions",
    categoryUrl: "/products/software",
    subtitle: "Weighbridge Management System",
    price: 150000,
    priceLabel: "per license",
    description: "Comprehensive weighbridge management software for automated vehicle weighing, ticketing, and reporting.",
    icon: Code,
    images: [weighspringSoftware],
    highlights: [
      "Automated vehicle weighing",
      "Real-time data processing",
      "Customizable reporting",
      "Multi-user access control"
    ],
    specifications: [
      "Platform: Windows 10/11",
      "Database: SQL Server / MySQL",
      "Interface: Modern web-based UI",
      "Reports: 50+ pre-built templates",
      "Integration: API available",
      "Users: Unlimited concurrent",
      "License: Per site",
      "Support: 24/7 available"
    ],
    features: [
      "Automated ticket generation",
      "RFID/Barcode integration",
      "Real-time monitoring dashboard",
      "SMS/Email notifications",
      "Mobile app companion",
      "Cloud backup"
    ]
  },
  {
    slug: "timespring",
    name: "Timespring",
    category: "Software Solutions",
    categoryUrl: "/products/software",
    subtitle: "Time-released Messaging Platform",
    price: 75000,
    priceLabel: "per license",
    description: "Time-released messaging system for scheduled communications and automated notifications.",
    icon: Clock,
    images: [timespringSoftware],
    highlights: [
      "Scheduled message delivery",
      "Multi-channel support",
      "Template management",
      "Analytics dashboard"
    ],
    specifications: [
      "Platform: Cloud-based",
      "Channels: SMS, Email, Push",
      "Scheduling: Advanced cron support",
      "Templates: Unlimited",
      "API: RESTful",
      "Storage: Encrypted",
      "Uptime: 99.9% SLA",
      "Scaling: Auto-scaling"
    ],
    features: [
      "Message scheduling",
      "Template editor",
      "Delivery tracking",
      "Multi-language support",
      "Bulk messaging",
      "Analytics reporting"
    ]
  },
  {
    slug: "payrollspring",
    name: "Payrollspring",
    category: "Software Solutions",
    categoryUrl: "/products/software",
    subtitle: "Payroll Processing System",
    price: 95000,
    priceLabel: "per license",
    description: "Automated payroll processing system with tax compliance and employee self-service portal.",
    icon: DollarSign,
    images: [payrollspringSoftware],
    highlights: [
      "Automated payroll calculation",
      "Tax compliance management",
      "Employee self-service portal",
      "Direct deposit support"
    ],
    specifications: [
      "Platform: Web-based",
      "Compliance: Tax regulations updated",
      "Integration: Accounting software",
      "Reports: Comprehensive payroll",
      "Security: Bank-level encryption",
      "Mobile: iOS & Android apps",
      "Users: Unlimited employees",
      "Support: Dedicated account manager"
    ],
    features: [
      "Automated calculations",
      "Leave management",
      "Expense tracking",
      "Performance reviews",
      "Document management",
      "Multi-currency"
    ]
  },
  {
    slug: "secuspring",
    name: "Secuspring",
    category: "Software Solutions",
    categoryUrl: "/products/software",
    subtitle: "Security Management Module",
    price: 120000,
    priceLabel: "per license",
    description: "Comprehensive security management module with access control and monitoring capabilities.",
    icon: Shield,
    images: [secuspringSoftware],
    highlights: [
      "Access control management",
      "Real-time monitoring",
      "Incident reporting",
      "Visitor management"
    ],
    specifications: [
      "Platform: Windows/Linux",
      "Database: PostgreSQL",
      "Access Control: RFID/Biometric",
      "Cameras: Unlimited supported",
      "Storage: Scalable",
      "Mobile: Native apps",
      "Integration: 3rd party systems",
      "Backup: Automatic daily"
    ],
    features: [
      "Access control",
      "Video surveillance",
      "Incident management",
      "Visitor logging",
      "Alert system",
      "Patrol tracking"
    ]
  },
  {
    slug: "safetyspring",
    name: "Safetyspring",
    category: "Software Solutions",
    categoryUrl: "/products/software",
    subtitle: "Safety Management System",
    price: 85000,
    priceLabel: "per license",
    description: "Safety management system for workplace incident tracking and compliance monitoring.",
    icon: Shield,
    images: [safetyspringSoftware],
    highlights: [
      "Incident tracking",
      "Safety compliance",
      "Risk assessment tools",
      "Training management"
    ],
    specifications: [
      "Platform: Cloud SaaS",
      "Compliance: OSHA standards",
      "Reports: Customizable",
      "Mobile: Field data collection",
      "Integration: ERP systems",
      "Users: Role-based access",
      "Storage: Unlimited",
      "Updates: Automatic"
    ],
    features: [
      "Incident reporting",
      "Risk assessments",
      "Safety audits",
      "Training tracking",
      "PPE management",
      "Contractor management"
    ]
  },
  {
    slug: "parkspring",
    name: "Parkspring",
    category: "Software Solutions",
    categoryUrl: "/products/software",
    subtitle: "Park Management System",
    price: 110000,
    priceLabel: "per license",
    description: "Park and facility management software for recreation centers, parks, and public spaces.",
    icon: ParkingCircle,
    images: [parkspringSoftware],
    highlights: [
      "Booking management",
      "Facility scheduling",
      "Payment processing",
      "Maintenance tracking"
    ],
    specifications: [
      "Platform: Web & Mobile",
      "Payment: Multiple gateways",
      "Booking: Real-time calendar",
      "Reports: Analytics dashboard",
      "Users: Unlimited",
      "Languages: Multi-language",
      "API: Available",
      "Training: Included"
    ],
    features: [
      "Online booking",
      "Resource scheduling",
      "Membership management",
      "Payment processing",
      "Maintenance logs",
      "Event management"
    ]
  },

  // Hardware Products
  {
    slug: "bluetooth-thermal-printer",
    name: "Mini Bluetooth Thermal Printers",
    category: "Hardware & Accessories",
    subcategory: "Printers",
    categoryUrl: "/products/hardware",
    price: 8500,
    description: "Portable thermal printers with Bluetooth connectivity for printing receipts, labels, and tickets on the go.",
    icon: Printer,
    images: [printerFront, printerSide],
    highlights: [
      "Portable and lightweight design",
      "Fast printing speed",
      "Long battery life",
      "Compatible with multiple devices"
    ],
    specifications: [
      "Connectivity: Bluetooth 5.0",
      "Print width: 58mm/80mm options",
      "Speed: Up to 90mm/s",
      "Battery: 2600mAh Li-ion",
      "Compatibility: Android/iOS/Windows",
      "Commands: ESC/POS",
      "Paper: Thermal paper roll",
      "Dimensions: Compact portable"
    ]
  },
  {
    slug: "laser-multifunction-printer",
    name: "Laser Multifunction Printer",
    category: "Hardware & Accessories",
    subcategory: "Printers",
    categoryUrl: "/products/hardware",
    price: 35000,
    description: "Office laser printer with print, scan, copy, and fax functions. High-volume printing for busy workplaces.",
    icon: Printer,
    images: [laserPrinterImg],
    highlights: [
      "Print, scan, copy & fax",
      "Up to 40 pages per minute",
      "Automatic duplex printing",
      "WiFi & Ethernet connectivity"
    ],
    specifications: [
      "Print Speed: 40ppm mono / 20ppm color",
      "Resolution: 1200 x 1200 dpi",
      "Duplex: Automatic two-sided",
      "Paper Tray: 250-sheet + 100-sheet bypass",
      "Duty Cycle: 80,000 pages/month",
      "Connectivity: USB/WiFi/Ethernet",
      "ADF: 50-sheet automatic feeder",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "label-printer",
    name: "Barcode Label Printer",
    category: "Hardware & Accessories",
    subcategory: "Printers",
    categoryUrl: "/products/hardware",
    price: 18000,
    description: "Industrial thermal transfer label printer for barcode labels, shipping labels, and asset tags.",
    icon: Printer,
    images: [labelPrinterImg],
    highlights: [
      "Thermal transfer & direct thermal",
      "Up to 203/300 dpi resolution",
      "Print width up to 108mm",
      "USB, Ethernet & Bluetooth"
    ],
    specifications: [
      "Print Method: Thermal transfer / Direct thermal",
      "Resolution: 203dpi / 300dpi options",
      "Speed: Up to 152mm/second",
      "Max Width: 108mm (4.25 inches)",
      "Media: Labels, tags, wristbands",
      "Connectivity: USB/Ethernet/Bluetooth",
      "Languages: ZPL, EPL, TSPL",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "receipt-printer",
    name: "Desktop Receipt Printer",
    category: "Hardware & Accessories",
    subcategory: "Printers",
    categoryUrl: "/products/hardware",
    price: 12000,
    description: "High-speed 80mm thermal receipt printer for POS systems, restaurants, and retail checkout counters.",
    icon: Printer,
    images: [receiptPrinterImg],
    highlights: [
      "250mm/s print speed",
      "Auto-cutter for clean receipts",
      "USB + Ethernet + Serial ports",
      "Paper-near-end sensor"
    ],
    specifications: [
      "Print Speed: 250mm/second",
      "Paper Width: 80mm (58mm compatible)",
      "Auto-cutter: Full or partial cut",
      "Interface: USB + Ethernet + Serial",
      "Commands: ESC/POS compatible",
      "Paper Roll: 83mm diameter max",
      "Sensor: Paper-near-end detection",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "cctv-camera-systems",
    name: "CCTV Camera Systems",
    category: "Hardware & Accessories",
    subcategory: "CCTV",
    categoryUrl: "/products/hardware",
    price: 35000,
    priceLabel: "from",
    description: "Professional CCTV surveillance systems with dome and bullet cameras, DVR/NVR recorders for complete security coverage.",
    icon: Video,
    images: [cctvCameraImg],
    highlights: [
      "HD & 4K resolution options",
      "Night vision capability",
      "Remote viewing via mobile app",
      "Weather-resistant IP66 rating"
    ],
    specifications: [
      "Resolution: 2MP / 4MP / 8MP options",
      "Night Vision: Up to 30m IR range",
      "Storage: DVR/NVR with HDD support",
      "Connectivity: PoE / WiFi options",
      "Viewing: Mobile app & web access",
      "Channels: 4/8/16/32 channel systems",
      "Weather Rating: IP66 outdoor rated",
      "Warranty: 2-year manufacturer"
    ]
  },
  {
    slug: "dome-cctv-camera",
    name: "Dome CCTV Camera",
    category: "Hardware & Accessories",
    subcategory: "CCTV",
    categoryUrl: "/products/hardware",
    price: 8500,
    description: "Indoor/outdoor dome camera with vandal-proof housing, ideal for retail stores, offices, and lobbies.",
    icon: Video,
    images: [cctvDomeImg],
    highlights: [
      "Vandal-proof IK10 housing",
      "Wide-angle 2.8mm lens",
      "Smart IR up to 30m",
      "PoE powered - single cable install"
    ],
    specifications: [
      "Resolution: 4MP (2560x1440)",
      "Lens: 2.8mm wide-angle",
      "IR Range: 30m Smart IR",
      "Protection: IP67 / IK10 vandal-proof",
      "Power: PoE (IEEE 802.3af)",
      "Compression: H.265+",
      "WDR: 120dB true WDR",
      "Warranty: 2-year manufacturer"
    ]
  },
  {
    slug: "bullet-cctv-camera",
    name: "Bullet CCTV Camera",
    category: "Hardware & Accessories",
    subcategory: "CCTV",
    categoryUrl: "/products/hardware",
    price: 7500,
    description: "Outdoor bullet camera with long-range night vision, perfect for perimeter surveillance and parking lots.",
    icon: Video,
    images: [cctvBulletImg],
    highlights: [
      "Long-range 50m IR night vision",
      "IP67 weatherproof for outdoor use",
      "Motorized varifocal lens",
      "Built-in microphone for audio"
    ],
    specifications: [
      "Resolution: 4MP (2688x1520)",
      "Lens: 2.8-12mm motorized varifocal",
      "IR Range: 50m EXIR",
      "Protection: IP67 weatherproof",
      "Audio: Built-in microphone",
      "Compression: H.265+ / H.264+",
      "Power: PoE / 12V DC",
      "Warranty: 2-year manufacturer"
    ]
  },
  {
    slug: "ptz-cctv-camera",
    name: "PTZ Speed Dome Camera",
    category: "Hardware & Accessories",
    subcategory: "CCTV",
    categoryUrl: "/products/hardware",
    price: 45000,
    description: "Pan-Tilt-Zoom camera with 25x optical zoom and auto-tracking for large area surveillance.",
    icon: Video,
    images: [cctvPtzImg],
    highlights: [
      "25x optical zoom",
      "360° continuous pan",
      "Auto-tracking moving objects",
      "200m IR night vision range"
    ],
    specifications: [
      "Resolution: 4MP (2560x1440)",
      "Zoom: 25x optical / 16x digital",
      "Pan: 360° continuous",
      "Tilt: -15° to 90°",
      "IR Range: 200m",
      "Speed: 240°/s pan speed",
      "Presets: 300 preset positions",
      "Protection: IP66 / IK10"
    ]
  },
  {
    slug: "nvr-recorder",
    name: "NVR Network Video Recorder",
    category: "Hardware & Accessories",
    subcategory: "CCTV",
    categoryUrl: "/products/hardware",
    price: 25000,
    priceLabel: "from",
    description: "Network video recorder for IP camera systems with remote viewing and intelligent playback.",
    icon: Video,
    images: [cctvNvrImg],
    highlights: [
      "Up to 32 channel recording",
      "4K video output",
      "Remote mobile app viewing",
      "Smart search & playback"
    ],
    specifications: [
      "Channels: 8/16/32 options",
      "Resolution: Up to 12MP recording",
      "HDD: Up to 4x 10TB SATA",
      "Output: 4K HDMI + VGA",
      "Bandwidth: 256Mbps incoming",
      "Network: 2x Gigabit Ethernet",
      "PoE: Built-in PoE ports (select models)",
      "Warranty: 3-year manufacturer"
    ]
  },
  {
    slug: "barcode-scanners",
    name: "Barcode Scanners",
    category: "Hardware & Accessories",
    subcategory: "Scanners",
    categoryUrl: "/products/hardware",
    price: 4500,
    priceLabel: "from",
    description: "Professional handheld barcode and QR code scanners for retail, warehouse, and inventory management applications.",
    icon: Monitor,
    images: [barcodeScannerImg],
    highlights: [
      "1D and 2D barcode support",
      "Fast scanning speed",
      "USB and wireless options",
      "Durable construction"
    ],
    specifications: [
      "Scan Type: 1D/2D/QR codes",
      "Interface: USB / Bluetooth / Wi-Fi",
      "Scan Speed: 100+ scans/second",
      "Range: Up to 30cm reading distance",
      "Durability: 1.5m drop tested",
      "Battery: 2000mAh (wireless model)",
      "Compatibility: Windows/Mac/Android/iOS",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "wireless-barcode-scanner",
    name: "Wireless Barcode Scanner",
    category: "Hardware & Accessories",
    subcategory: "Scanners",
    categoryUrl: "/products/hardware",
    price: 7500,
    description: "Ergonomic wireless barcode scanner with charging cradle, ideal for warehouse and retail inventory management.",
    icon: Monitor,
    images: [wirelessScannerImg],
    highlights: [
      "2.4GHz wireless + Bluetooth dual mode",
      "Up to 100m wireless range",
      "400,000 barcode offline storage",
      "16-hour continuous battery life"
    ],
    specifications: [
      "Scan Type: 1D/2D/QR codes",
      "Wireless: 2.4GHz + Bluetooth 5.0",
      "Range: Up to 100m line of sight",
      "Storage: 400,000 barcodes offline",
      "Battery: 2200mAh, 16hr continuous",
      "Drop Test: 1.8m to concrete",
      "IP Rating: IP54 dust/splash proof",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "document-scanner",
    name: "Document Scanner",
    category: "Hardware & Accessories",
    subcategory: "Scanners",
    categoryUrl: "/products/hardware",
    price: 28000,
    description: "High-speed duplex document scanner for digitizing receipts, invoices, contracts, and ID cards.",
    icon: Monitor,
    images: [documentScannerImg],
    highlights: [
      "40 pages per minute duplex scanning",
      "Automatic document feeder (50 sheets)",
      "OCR text recognition included",
      "Scan to cloud, email, or folder"
    ],
    specifications: [
      "Speed: 40ppm / 80ipm (duplex)",
      "ADF Capacity: 50-sheet feeder",
      "Resolution: Up to 600 dpi optical",
      "Scan Size: A4, Letter, ID cards",
      "Output: PDF, JPEG, TIFF, searchable PDF",
      "Connectivity: USB 3.0 / WiFi",
      "Software: OCR & document management",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "fixed-mount-scanner",
    name: "Fixed Mount Presentation Scanner",
    category: "Hardware & Accessories",
    subcategory: "Scanners",
    categoryUrl: "/products/hardware",
    price: 12000,
    description: "Hands-free countertop barcode scanner for high-volume retail checkout and self-service kiosks.",
    icon: Monitor,
    images: [fixedScannerImg],
    highlights: [
      "Hands-free presentation scanning",
      "Omnidirectional scan pattern",
      "Reads phone screens & paper",
      "Compact countertop design"
    ],
    specifications: [
      "Scan Type: 1D/2D omnidirectional",
      "Scan Speed: 1500 scans/second",
      "Interface: USB / RS232",
      "Reading: Paper, phone, laminated",
      "Trigger: Auto-sense / manual",
      "Dimensions: 75 x 75 x 155mm",
      "Weight: 210g",
      "Warranty: 2-year manufacturer"
    ]
  },
  {
    slug: "cs30-android-pos",
    name: "CS30 Multipurpose Android POS",
    category: "Hardware & Accessories",
    subcategory: "POS Systems",
    categoryUrl: "/products/hardware",
    price: 32000,
    description: "All-in-one Android POS terminal with integrated printer and multiple connectivity options.",
    icon: Monitor,
    images: [androidPosImg],
    highlights: [
      "All-in-one design",
      "Built-in thermal printer",
      "Multiple payment options",
      "4G connectivity"
    ],
    specifications: [
      "OS: Android 11",
      "Display: 5.5 inch touchscreen",
      "Printer: Built-in 58mm thermal",
      "Connectivity: 4G/WiFi/Bluetooth",
      "Cameras: Front & rear",
      "Payment: NFC/MSR/Chip reader",
      "Battery: Rechargeable",
      "Apps: Google Play certified"
    ]
  },
  {
    slug: "windows-pos-terminal",
    name: "Windows POS Terminal",
    category: "Hardware & Accessories",
    subcategory: "POS Systems",
    categoryUrl: "/products/hardware",
    price: 55000,
    description: "Professional Windows-based POS terminal with 15.6\" touchscreen, perfect for restaurants and retail stores.",
    icon: Monitor,
    images: [windowsPosImg],
    highlights: [
      "15.6\" capacitive touchscreen",
      "Intel Celeron / Core i3 processor",
      "Fanless silent operation",
      "Multiple peripheral ports"
    ],
    specifications: [
      "OS: Windows 10/11 IoT",
      "Display: 15.6\" capacitive touch",
      "Processor: Intel Celeron J4125 / i3",
      "RAM: 4GB / 8GB DDR4",
      "Storage: 128GB / 256GB SSD",
      "Ports: USB x6, COM x2, LAN, VGA",
      "Peripherals: MSR, VFD display optional",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "cash-drawer",
    name: "Cash Drawer",
    category: "Hardware & Accessories",
    subcategory: "POS Systems",
    categoryUrl: "/products/hardware",
    price: 6500,
    description: "Heavy-duty metal cash drawer with automatic open feature, compatible with all POS systems and receipt printers.",
    icon: Monitor,
    images: [cashDrawerImg],
    highlights: [
      "Heavy-duty steel construction",
      "5 bill / 8 coin compartments",
      "Auto-open via printer signal",
      "Key lock for security"
    ],
    specifications: [
      "Material: Cold-rolled steel",
      "Compartments: 5 bill / 8 coin",
      "Interface: RJ11 (printer driven)",
      "Key Lock: 2 keys included",
      "Dimensions: 410 x 415 x 100mm",
      "Weight: 6.5kg",
      "Manual Open: Key or button",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "network-equipment",
    name: "Network Equipment",
    category: "Hardware & Accessories",
    subcategory: "Networking",
    categoryUrl: "/products/hardware",
    price: 15000,
    priceLabel: "from",
    description: "Industrial-grade networking solutions for connecting weighing systems and IoT devices.",
    icon: Wifi,
    images: [networkEquipmentImg],
    highlights: [
      "Industrial-grade reliability",
      "Wide temperature range",
      "PoE support",
      "DIN rail mounting"
    ],
    specifications: [
      "Type: Switches, Routers, AP",
      "Ports: 4-24 port options",
      "PoE: IEEE 802.3af/at",
      "Temperature: -40°C to 75°C",
      "Mounting: DIN rail/wall",
      "Management: Web/SNMP",
      "Redundancy: Dual power input",
      "Certification: Industrial rated"
    ]
  },
  {
    slug: "wifi-access-point",
    name: "WiFi Access Point",
    category: "Hardware & Accessories",
    subcategory: "Networking",
    categoryUrl: "/products/hardware",
    price: 12000,
    description: "Enterprise-grade ceiling-mounted WiFi 6 access point for seamless wireless coverage in offices and warehouses.",
    icon: Wifi,
    images: [wifiAccessPointImg],
    highlights: [
      "WiFi 6 (802.11ax) support",
      "Up to 150 concurrent clients",
      "PoE powered — no power cable needed",
      "Centralized cloud management"
    ],
    specifications: [
      "Standard: WiFi 6 (802.11ax)",
      "Speed: Up to 1.8Gbps dual-band",
      "Clients: 150+ concurrent",
      "Power: PoE (802.3at)",
      "Mounting: Ceiling / wall",
      "Management: Cloud controller",
      "Security: WPA3, VLAN, ACL",
      "Warranty: 2-year manufacturer"
    ]
  },
  {
    slug: "managed-network-switch",
    name: "Managed PoE Network Switch",
    category: "Hardware & Accessories",
    subcategory: "Networking",
    categoryUrl: "/products/hardware",
    price: 22000,
    priceLabel: "from",
    description: "24-port Gigabit managed PoE switch for powering IP cameras, access points, and VoIP phones.",
    icon: Wifi,
    images: [networkSwitchImg],
    highlights: [
      "24 Gigabit PoE+ ports",
      "370W total PoE budget",
      "Layer 2+ managed features",
      "Rack-mountable 1U design"
    ],
    specifications: [
      "Ports: 24x Gigabit PoE+ / 4x SFP",
      "PoE Budget: 370W total",
      "Switching: 56Gbps capacity",
      "Management: Web/CLI/SNMP",
      "Features: VLAN, QoS, IGMP, LAG",
      "Mounting: 19\" rack (1U)",
      "Fans: Smart fan control",
      "Warranty: Limited lifetime"
    ]
  },
  {
    slug: "server-rack-cabinet",
    name: "Server Rack Cabinet",
    category: "Hardware & Accessories",
    subcategory: "Networking",
    categoryUrl: "/products/hardware",
    price: 35000,
    priceLabel: "from",
    description: "Professional server rack cabinet for organizing network switches, patch panels, servers, and UPS units.",
    icon: Wifi,
    images: [serverRackImg],
    highlights: [
      "12U / 22U / 42U size options",
      "Lockable front & rear doors",
      "Built-in cable management",
      "Ventilated with fan option"
    ],
    specifications: [
      "Sizes: 12U / 22U / 42U",
      "Width: 600mm standard",
      "Depth: 600mm / 800mm / 1000mm",
      "Load Capacity: Up to 800kg",
      "Doors: Perforated front, solid rear",
      "Accessories: Shelves, PDU, fans",
      "Material: Cold-rolled steel",
      "Warranty: 2-year manufacturer"
    ]
  },

  // Computers & Laptops
  {
    slug: "business-laptop",
    name: "Business Laptop",
    category: "Hardware & Accessories",
    subcategory: "Computers",
    categoryUrl: "/products/hardware",
    price: 65000,
    priceLabel: "from",
    description: "Professional business laptop with Intel Core i5 processor, perfect for office productivity and fieldwork.",
    icon: Monitor,
    images: [laptopImg],
    highlights: [
      "Intel Core i5/i7 processor options",
      "8GB/16GB RAM configurations",
      "256GB/512GB SSD storage",
      "Full HD 14-inch display"
    ],
    specifications: [
      "Processor: Intel Core i5-1335U / i7-1355U",
      "RAM: 8GB / 16GB DDR4",
      "Storage: 256GB / 512GB NVMe SSD",
      "Display: 14\" FHD IPS (1920x1080)",
      "Battery: Up to 10 hours",
      "OS: Windows 11 Pro",
      "Ports: USB-C, USB-A, HDMI, Ethernet",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "desktop-computer",
    name: "Desktop Computer",
    category: "Hardware & Accessories",
    subcategory: "Computers",
    categoryUrl: "/products/hardware",
    price: 55000,
    priceLabel: "from",
    description: "Complete desktop PC setup with monitor, keyboard, and mouse — ideal for office and business use.",
    icon: Monitor,
    images: [desktopPcImg],
    highlights: [
      "Complete setup with peripherals",
      "Powerful Intel Core processor",
      "Expandable storage and RAM",
      "Multiple display output"
    ],
    specifications: [
      "Processor: Intel Core i5-12400",
      "RAM: 8GB DDR4 (expandable to 64GB)",
      "Storage: 512GB SSD + 1TB HDD",
      "Monitor: 21.5\" FHD included",
      "Graphics: Intel UHD 730",
      "OS: Windows 11 Pro",
      "Ports: USB 3.0, HDMI, VGA, LAN",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "all-in-one-pc",
    name: "All-in-One PC",
    category: "Hardware & Accessories",
    subcategory: "Computers",
    categoryUrl: "/products/hardware",
    price: 78000,
    description: "Sleek all-in-one desktop with built-in 23.8\" display, saving desk space while delivering powerful performance.",
    icon: Monitor,
    images: [allInOnePcImg],
    highlights: [
      "Space-saving all-in-one design",
      "23.8\" Full HD touchscreen option",
      "Built-in webcam and speakers",
      "Silent operation"
    ],
    specifications: [
      "Processor: Intel Core i5-1240P",
      "RAM: 16GB DDR4",
      "Storage: 512GB NVMe SSD",
      "Display: 23.8\" FHD IPS (touch optional)",
      "Webcam: Built-in FHD with mic",
      "Speakers: Built-in stereo",
      "OS: Windows 11 Pro",
      "Warranty: 1-year manufacturer"
    ]
  },

  // More Accessories
  {
    slug: "cables-and-adapters",
    name: "Cables & Adapters",
    category: "Hardware & Accessories",
    subcategory: "Accessories",
    categoryUrl: "/products/hardware",
    price: 500,
    priceLabel: "from",
    description: "Complete range of USB, HDMI, Ethernet, and power cables plus adapters for all connectivity needs.",
    icon: Monitor,
    images: [cablesAdaptersImg],
    highlights: [
      "USB-A, USB-C, Micro-USB cables",
      "HDMI & DisplayPort cables",
      "Ethernet Cat5e/Cat6 cables",
      "Power adapters and chargers"
    ],
    specifications: [
      "USB Cables: Type-A, Type-C, Micro",
      "Video: HDMI 2.0 / DisplayPort 1.4",
      "Network: Cat5e / Cat6 / Cat6a",
      "Lengths: 1m to 30m options",
      "Power: 12V/24V adapters",
      "Converters: USB-to-Serial, HDMI-to-VGA",
      "Quality: Gold-plated connectors",
      "Warranty: 6-month replacement"
    ]
  },
  {
    slug: "ups-power-backup",
    name: "UPS Power Backup",
    category: "Hardware & Accessories",
    subcategory: "Accessories",
    categoryUrl: "/products/hardware",
    price: 12000,
    priceLabel: "from",
    description: "Uninterruptible power supply units to protect your equipment from power surges and outages.",
    icon: Monitor,
    images: [upsUnitImg],
    highlights: [
      "Surge and spike protection",
      "Battery backup during outages",
      "Auto voltage regulation",
      "Multiple outlet options"
    ],
    specifications: [
      "Capacity: 650VA / 1000VA / 1500VA / 3000VA",
      "Type: Line-interactive",
      "Transfer Time: <6ms",
      "Outlets: 4-8 IEC outlets",
      "AVR: Automatic voltage regulation",
      "Battery: Sealed lead-acid",
      "Runtime: Up to 30 min (half load)",
      "Warranty: 2-year manufacturer"
    ]
  },
  {
    slug: "mounts-and-stands",
    name: "Mounts & Stands",
    category: "Hardware & Accessories",
    subcategory: "Accessories",
    categoryUrl: "/products/hardware",
    price: 3500,
    priceLabel: "from",
    description: "Ergonomic monitor mounts, laptop stands, and display brackets for comfortable workstation setups.",
    icon: Monitor,
    images: [mountsStandsImg],
    highlights: [
      "Monitor arm mounts (single/dual)",
      "Laptop stands and risers",
      "VESA compatible brackets",
      "Cable management included"
    ],
    specifications: [
      "Monitor Arms: Single & dual options",
      "VESA: 75x75 / 100x100 compatible",
      "Weight Capacity: Up to 12kg per arm",
      "Adjustment: Height, tilt, swivel, rotate",
      "Laptop Stands: 10-17 inch support",
      "Material: Aluminum alloy",
      "Clamp: Desk clamp or grommet",
      "Warranty: 1-year manufacturer"
    ]
  },
  {
    slug: "accessories-general",
    name: "General Accessories",
    category: "Hardware & Accessories",
    subcategory: "Accessories",
    categoryUrl: "/products/hardware",
    price: 2500,
    priceLabel: "from",
    description: "Complete range of accessories including protective cases, labels, ribbons, and installation kits.",
    icon: Monitor,
    images: [accessoriesImg],
    highlights: [
      "Wide range of options",
      "Quality components",
      "Compatible with all systems",
      "Bulk ordering available"
    ],
    specifications: [
      "Cases: Protective & transport",
      "Consumables: Labels & ribbons",
      "Tools: Installation kits",
      "Mounts: Various brackets/stands",
      "Power: Adapters & UPS units",
      "Cleaning: Screen & lens kits",
      "Storage: Memory cards & drives",
      "Warranty: Component specific"
    ]
  }
];
