export interface Amenity {
  id: string;
  name: string;
  desc: string;
  distance: string;
  type: "hospital" | "square" | "gov" | "school" | "mall";
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  color: string;
}

export interface Road {
  name: string;
  path: string; // SVG path
  labelX: number;
  labelY: number;
  angle?: number;
}

export interface ProductItem {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
}

export interface ProjectConfig {
  projectName: string;
  developer: string;
  location: string;
  subLocation: string;
  scaleText: string;
  radiusText: string;
  totalProductsText: string;
  roads: Road[];
  amenities: Amenity[];
  products: ProductItem[];
  constructionDate: string;
  constructionStatus: string;
}

export const sampleProject: ProjectConfig = {
  projectName: "ELITE RESIDENCE",
  developer: "SKYLAND GROUP",
  location: "HÀ TĨNH",
  subLocation: "PHƯỜNG THÀNH SEN",
  scaleText: "KHU ĐÔ THỊ 10,2 HA",
  radiusText: "BÁN KÍNH 1,4-2KM",
  totalProductsText: "232 SẢN PHẨM",
  constructionDate: "KHỞI CÔNG 07/2025",
  constructionStatus: "THI CÔNG ĐỒNG BỘ",
  roads: [
    {
      name: "NGUYỄN CÔNG TRỨ",
      path: "M 0 500 L 250 510 L 450 560 L 720 630",
      labelX: 340,
      labelY: 480,
    },
    {
      name: "NGÕ 119 N.T. THIÊN",
      path: "M 480 570 L 720 540",
      labelX: 580,
      labelY: 490,
    },
    {
      name: "TRỤC CHÍNH ĐÔ THỊ",
      path: "M 150 200 L 260 700 L 380 1100 L 720 850",
      labelX: 200,
      labelY: 650,
    },
  ],
  amenities: [
    {
      id: "bv",
      name: "BV ĐA KHOA",
      desc: "Y TẾ TUYẾN TỈNH",
      distance: "1,5 KM",
      type: "hospital",
      startX: 420,
      startY: 450,
      targetX: 250,
      targetY: 660,
      color: "#ec4899", // pink
    },
    {
      id: "qt",
      name: "QUẢNG TRƯỜNG",
      desc: "TRUNG TÂM THÀNH SEN",
      distance: "1,8 KM",
      type: "square",
      startX: 420,
      startY: 450,
      targetX: 530,
      targetY: 710,
      color: "#eab308", // yellow gold
    },
    {
      id: "ubnd",
      name: "UBND PHƯỜNG",
      desc: "HÀNH CHÍNH CÔNG",
      distance: "2,0 KM",
      type: "gov",
      startX: 420,
      startY: 450,
      targetX: 510,
      targetY: 820,
      color: "#06b6d4", // cyan
    },
  ],
  products: [
    {
      id: "p1",
      title: "134 LIỀN KỀ",
      subtitle: "Kiến trúc Tân cổ điển Châu Âu",
      image: "assets/frame_011.jpg",
    },
    {
      id: "p2",
      title: "54 SHOPHOUSE",
      subtitle: "Mặt tiền thương mại 7,5 × 20M",
      image: "assets/frame_009.jpg",
    },
    {
      id: "p3",
      title: "44 BIỆT THỰ",
      subtitle: "Không gian sống thượng lưu view hồ",
      image: "assets/frame_008.jpg",
    },
  ],
};
