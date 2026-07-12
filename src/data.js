import { Armchair, Gauge, House, Palette, Sparkles } from "lucide-react";

export const NAV_ITEMS = [
  { id: "hero", label: "首页", icon: House },
  { id: "design", label: "设计", icon: Palette },
  { id: "space", label: "空间", icon: Armchair },
  { id: "intelligence", label: "智能", icon: Sparkles },
  { id: "drive", label: "驾控", icon: Gauge },
];

export const PAINTS = [
  {
    id: "sailimu",
    name: "赛里木青",
    image: "/assets/paint-sailimu.jpg",
    color: "#7895a1",
    description: "湖光映入车身，冷冽而从容。",
  },
  {
    id: "damo",
    name: "大漠金棕",
    image: "/assets/paint-damo.jpg",
    color: "#8c6b52",
    description: "温润金棕，随光线流转出深浅层次。",
  },
  {
    id: "yunshan",
    name: "云杉绿",
    image: "/assets/paint-yunshan.jpg",
    color: "#29493b",
    description: "沉静绿意，把山林气息收进锋面。",
  },
];

export const SPACE_STATS = [
  ["3785 mm", "阔绰座舱空间"],
  ["4 席", "零重力座椅"],
  ["3.2 m²", "纯平地板面积"],
  ["1063 L", "开阔后备箱"],
];

export const MEDIA_STATS = [
  ["120 英寸", "影院级宽幅画面"],
  ["43 颗", "高性能扬声器"],
  ["2920 W", "旗舰声学功率"],
];

export const POWER_STATS = [
  ["750 km", "CLTC 纯电续航"],
  ["1405 km", "CLTC 增程综合续航"],
  ["5.1 m", "最小转弯半径"],
];
